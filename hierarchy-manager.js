// Hierarchy, card placements and workflow projections commit in one local snapshot.
// Submitted request/source snapshots remain evidence of the original submission.
const HierarchyManager = (() => {
  const key = "kh.hierarchy.workspace.v1";
  const clone = (value) => JSON.parse(JSON.stringify(value));
  const levels = { Hub: "Sector", Sector: "Category", Category: "Topic", Topic: "Subtopic", Subtopic: "Extra Keyword", "Extra Keyword": "Extra Keyword" };
  let state = null;
  let raw = null;
  let error = "";

  function nodes(tree = state.tree) {
    const result = [];
    const visit = (node, parentId, path) => {
      const next = node.id === "root" ? [] : [...path, { id: node.id, name: node.name }];
      result.push({ ...node, parentId, path: next, label: next.map((n) => n.name).join(" / ") || "Knowledge Hub" });
      (node.children || []).forEach((child) => visit(child, node.id, next));
    };
    visit(tree, "", []);
    return result;
  }

  function nodeForPath(path, list = nodes()) {
    if (Array.isArray(path)) return list.find((n) => n.id === path.filter((n) => n.id !== "root").at(-1)?.id);
    const segments = String(path || "").replace(/^Knowledge Hub\s*\/\s*/i, "").split("/").map((s) => normalize(s.trim())).filter(Boolean);
    return list.find((n) => n.path.length === segments.length && segments.length > 0 && n.path.every((p, i) => normalize(p.name) === segments[i]));
  }

  function legacyWorkflows() {
    return Object.fromEntries(Object.values(WorkflowStorage.KEYS).map((k) => {
      const text = localStorage.getItem(k);
      return [k, text === null ? (k === WorkflowStorage.KEYS.counters ? {} : []) : JSON.parse(text)];
    }));
  }

  // Backfill workflow keys added by later builds so an older saved snapshot
  // (raw !== null) still passes checkState instead of blocking hierarchy edits.
  function normalizeWorkflowKeys(value) {
    if (!value || typeof value !== "object" || typeof value.workflows !== "object") return value;
    Object.values(WorkflowStorage.KEYS).forEach((k) => {
      if (!(k in value.workflows)) value.workflows[k] = k === WorkflowStorage.KEYS.counters ? {} : [];
    });
    return value;
  }

  function checkState(value) {
    if (value?.schema !== 1 || !value.tree || !value.placements || !value.workflows || !Array.isArray(value.changes) || !Array.isArray(value.archives) || !Array.isArray(value.scopes)) throw new Error("Unrecognized hierarchy storage. Restore a valid workspace before editing.");
    const list = nodes(value.tree);
    const ids = new Set(list.map((n) => n.id));
    if (ids.size !== list.length || value.tree.id !== "root" || cards.some((c) => !ids.has(value.placements[c.ref]) || value.placements[c.ref] === "root")) throw new Error("A saved card location is invalid. Hierarchy editing is blocked to protect your data.");
    for (const k of Object.values(WorkflowStorage.KEYS)) {
      if (k !== WorkflowStorage.KEYS.counters && !Array.isArray(value.workflows[k])) throw new Error("A saved workflow collection is invalid. Hierarchy editing is blocked.");
    }
  }

  function fresh() {
    if (error || !state) throw new Error(error || "Hierarchy is not ready.");
    const text = localStorage.getItem(key);
    if (text !== null) {
      const latest = normalizeWorkflowKeys(JSON.parse(text));
      checkState(latest);
      if (JSON.stringify([latest.tree, latest.placements]) !== JSON.stringify([state.tree, state.placements])) throw new Error("The hierarchy changed in another tab. Reload before reviewing this change.");
      state = latest;
    } else if (raw !== null) {
      throw new Error("Workspace storage changed in another tab. Reload before editing.");
    } else {
      state.workflows = legacyWorkflows();
    }
    raw = text;
    return state;
  }

  function save(next) {
    checkState(next);
    if (localStorage.getItem(key) !== raw) throw new Error("The workspace changed. Review again before accepting.");
    next.revision = state.revision + 1;
    const text = JSON.stringify(next);
    try { localStorage.setItem(key, text); }
    catch { throw new Error("The change could not be saved. Browser storage may be full or unavailable. Nothing was changed."); }
    state = next;
    raw = text;
  }

  function requireManager() {
    if (!authorizedManager || currentWorkspace !== "manager") throw new Error("Only an authorized Manager can change the hierarchy.");
    fresh();
  }

  function activeDraft() {
    return wfState?.draft && wfState.step !== "saved" ? wfState.draft : null;
  }

  function effectiveNode(record, snapshot = state) {
    const list = nodes(snapshot.tree);
    const proposed = record.sectionChanges?.hierarchy?.proposed;
    if (Array.isArray(proposed) && proposed.length) return nodeForPath(proposed, list);
    if (record.type === "UPDATE_CARD" && record.targetCardRef) return list.find((n) => n.id === snapshot.placements[record.targetCardRef]);
    return nodeForPath(record.hierarchyPath, list) || list.find((n) => n.id === record.resolvedHierarchyNodeId) || nodeForPath(record.resolvedHierarchyPath || record.hierarchyPathLabel, list);
  }

  function impact(nodeId, snapshot = state) {
    const list = nodes(snapshot.tree);
    const source = list.find((n) => n.id === nodeId);
    if (!source) throw new Error("Select an existing section.");
    const ids = new Set(list.filter((n) => n.id === nodeId || n.path.some((p) => p.id === nodeId)).map((n) => n.id));
    const affectedCards = cards.filter((c) => ids.has(snapshot.placements[c.ref]));
    const refs = new Set(affectedCards.map((c) => c.ref));
    const touches = (r, submitted = false) => {
      if (submitted) return ids.has(effectiveNode(r, snapshot)?.id) || refs.has(r.targetCardRef) || ids.has(r.suggestedTopic?.parentNodeId);
      const parts = r.proposedCards || [r];
      return parts.some((pc) => refs.has(pc.targetCardRef || r.targetCardRef)
        || ids.has(nodeForPath(pc.hierarchyPath, list)?.id)
        || ids.has(nodeForPath(pc.hierarchyPathLabel || r.resolvedHierarchyPath || r.baseHierarchyPath, list)?.id)
        || ids.has(nodeForPath(pc.sectionChanges?.hierarchy?.proposed || r.sectionChanges?.hierarchy?.proposed, list)?.id)
        || ids.has(pc.suggestedTopic?.parentNodeId || r.proposedHierarchyChange?.suggestedTopic?.parentNodeId));
    };
    const requests = snapshot.workflows[WorkflowStorage.KEYS.requests].filter((r) => ["SUBMITTED", "IN_REVIEW"].includes(r.status) && touches(r, true));
    const agents = snapshot.workflows[WorkflowStorage.KEYS.agentDrafts].slice();
    const active = activeDraft();
    if (active) {
      const i = agents.findIndex((d) => d.id === active.id);
      if (i >= 0) agents[i] = active; else agents.push(active);
    }
    const drafts = [...agents.filter((d) => touches(d)), ...snapshot.workflows[WorkflowStorage.KEYS.managerDrafts].filter((d) => !["PUBLISHED", "ARCHIVED", "DISCARDED"].includes(d.status) && (touches(d) || (d.sourceRequestIds || []).some((id) => {
      const req = snapshot.workflows[WorkflowStorage.KEYS.requests].find((r) => r.id === id);
      return req && touches(req, true);
    })))];
    const alerts = snapshot.scopes.filter((a) => ids.has(a.subcategory || a.sector));
    const children = list.filter((n) => n.parentId === nodeId);
    const blockers = [];
    if (affectedCards.length) blockers.push(`Move the ${affectedCards.length} current card(s) to a confirmed location first.`);
    if (children.length) blockers.push(`Move or close the ${children.length} child section(s) first.`);
    if (requests.length) blockers.push(`Resolve or reject ${requests.length} pending card request(s) before closing.`);
    if (drafts.length) blockers.push(`Relocate or discard ${drafts.length} active draft(s) before closing.`);
    if (alerts.length) blockers.push(`${alerts.length} operational alert(s) still reference this section; it cannot be closed.`);
    return { source, cards: affectedCards, children, requests, drafts, alerts, blockers };
  }

  function fingerprint() {
    return JSON.stringify([state.tree, state.placements, state.scopes,
      state.workflows[WorkflowStorage.KEYS.requests], state.workflows[WorkflowStorage.KEYS.agentDrafts],
      state.workflows[WorkflowStorage.KEYS.managerDrafts], activeDraft()]);
  }

  function plan(input) {
    const change = clone(input);
    const next = clone(state);
    const before = nodes();
    const cardRef = change.type === "moveCard" ? String(change.ref || "") : "";
    const cardRefs = change.type === "moveCards" && Array.isArray(change.refs) ? change.refs.map(String) : [];
    const sourceId = cardRef ? (state.placements[cardRef] || "") : change.nodeId;
    const source = before.find((n) => n.id === sourceId);
    const archived = state.archives.find((n) => n.id === change.nodeId);
    const imp = source ? impact(source.id) : { cards: [], requests: [], drafts: [], blockers: [], children: [] };
    const targetId = change.type === "add" ? change.parentId : change.destinationId;
    const destination = before.find((n) => n.id === targetId);
    const allowed = ["add", "edit", "move", "relocate", "close", "restore", "moveCard", "moveCards"];
    if (!allowed.includes(change.type)) throw new Error("Choose a supported hierarchy action.");
    if (!["add", "restore", "moveCards"].includes(change.type) && (!source || source.id === "root")) throw new Error("The Knowledge Hub root cannot be edited, moved or closed.");
    if (change.type === "restore" && !archived) throw new Error("This closed section is no longer available.");
    if (["add", "move", "relocate", "restore", "moveCard", "moveCards"].includes(change.type) && !destination) throw new Error("Choose and confirm a destination from the dropdown.");
    if (change.type === "moveCard") {
      if (!cardRef || !cards.some((c) => c.ref === cardRef)) throw new Error("Choose a current card to move.");
      if (destination.id === "root") throw new Error("Cards must belong to a sector or a section, not the Hub root.");
      if (state.placements[cardRef] === destination.id) throw new Error("This card is already in that section.");
    }
    if (change.type === "moveCards") {
      if (!cardRefs.length) throw new Error("Select at least one card to move.");
      if (new Set(cardRefs).size !== cardRefs.length) throw new Error("Each card can only be selected once.");
      const unknown = cardRefs.filter((ref) => !cards.some((c) => c.ref === ref));
      if (unknown.length) throw new Error(`These cards are no longer available: ${unknown.join(", ")}.`);
      if (destination.id === "root") throw new Error("Cards must belong to a sector or a section, not the Hub root.");
      const moving = cardRefs.filter((ref) => state.placements[ref] !== destination.id);
      if (!moving.length) throw new Error("The selected cards are already in that section.");
      change.refs = moving;
    }
    if (["move", "relocate"].includes(change.type) && (destination.id === source.id || destination.path.some((p) => p.id === source.id))) throw new Error("Choose a location outside the section being moved or emptied.");
    if (["move", "restore"].includes(change.type) && levels[destination.level] !== (source || archived).level) throw new Error(`Choose a parent suitable for a ${(source || archived).level}.`);
    if (change.type === "move" && source.parentId === destination.id) throw new Error("This section is already at that location.");
    if (change.type === "relocate" && destination.id === "root") throw new Error("Cards must belong to a sector or a section, not the Hub root.");
    const name = ["add", "edit"].includes(change.type) ? String(change.name || "").trim().replace(/\s+/g, " ") : (source || archived)?.name;
    if (["add", "edit"].includes(change.type) && (!name || name.length > 80 || /[/\\\x00-\x1f]/.test(name) || !normalize(name))) throw new Error("Enter a section name of 1-80 characters, without slashes or control characters.");
    if (String(change.orbitLabel || "").length > 40) throw new Error("Keep the short Orbit label to 40 characters or fewer.");
    const parentId = change.type === "edit" ? source.parentId : targetId;
    if (["add", "edit", "move", "restore"].includes(change.type) && before.some((n) => n.parentId === parentId && n.id !== source?.id && normalize(n.name) === normalize(name))) throw new Error("A section with that name already exists at this exact location.");
    const get = (id) => findNode(next.tree, id, [])?.node;
    let destinationLabel = destination?.label || "";
    if (change.type === "add") {
      change.newId ||= `node-${crypto.randomUUID()}`;
      change.name = name;
      get(parentId).children.push({ id: change.newId, name, level: levels[destination.level], orbitLabel: String(change.orbitLabel || "").trim(), children: [] });
      destinationLabel = nodes(next.tree).find((n) => n.id === change.newId).label;
    } else if (change.type === "edit") {
      const node = get(source.id);
      const short = String(change.orbitLabel || "").trim();
      if (node.name === name && (node.orbitLabel || "") === short) throw new Error("There are no changes to review.");
      node.name = name;
      node.orbitLabel = short;
      change.name = name;
      destinationLabel = nodes(next.tree).find((n) => n.id === source.id).label;
    } else if (change.type === "move") {
      const node = get(source.id);
      get(source.parentId).children = get(source.parentId).children.filter((n) => n.id !== source.id);
      get(destination.id).children.push(node);
      destinationLabel = nodes(next.tree).find((n) => n.id === source.id).label;
    } else if (change.type === "relocate") {
      const refs = change.cardRefs || imp.cards.map((c) => c.ref);
      if (!refs.length || new Set(refs).size !== refs.length || refs.some((ref) => !imp.cards.some((c) => c.ref === ref))) throw new Error("Select current cards from this section to move.");
      change.cardRefs = refs;
      refs.forEach((ref) => { next.placements[ref] = destination.id; });
    } else if (change.type === "moveCard") {
      next.placements[cardRef] = destination.id;
      destinationLabel = nodes(next.tree).find((n) => n.id === destination.id).label;
    } else if (change.type === "moveCards") {
      (change.refs || []).forEach((ref) => { next.placements[ref] = destination.id; });
      destinationLabel = nodes(next.tree).find((n) => n.id === destination.id).label;
    } else if (change.type === "close") {
      if (imp.blockers.length) throw new Error(`This section is not empty. ${imp.blockers.join(" ")}`);
      next.archives.push({ ...clone(get(source.id)), label: source.label, parentId: source.parentId, closedAt: new Date().toISOString() });
      get(source.parentId).children = get(source.parentId).children.filter((n) => n.id !== source.id);
      destinationLabel = "Closed (recoverable)";
    } else if (change.type === "restore") {
      const { label, parentId: oldParent, closedAt, ...node } = archived;
      get(destination.id).children.push(node);
      next.archives = next.archives.filter((n) => n.id !== node.id);
      destinationLabel = nodes(next.tree).find((n) => n.id === node.id).label;
    }
    const after = nodes(next.tree);
    const affectedCards = cards.map((card) => ({ ref: card.ref, title: card.title,
      from: before.find((n) => n.id === state.placements[card.ref]).label,
      to: after.find((n) => n.id === next.placements[card.ref]).label,
    })).filter((c) => c.from !== c.to);
    const movedCount = change.type === "moveCards" ? (change.refs || []).length : 0;
    return { next, preview: { change,
      sourceLabel: change.type === "moveCard" ? `${cardRef} · ${source.label}`
        : change.type === "moveCards" ? `${movedCount} selected card${movedCount === 1 ? "" : "s"}`
        : (source?.label || archived?.label || destination.label),
      destinationLabel, affectedCards, childCount: ["moveCard", "moveCards"].includes(change.type) ? 0 : imp.children.length,
      requests: imp.requests.map((r) => ({ id: r.id, title: r.title || r.targetCardRef, status: r.status })),
      drafts: imp.drafts.map((d) => ({ id: d.id, title: d.title || d.proposedTitle || d.proposedCards?.[0]?.title || "Untitled draft" })),
    } };
  }

  function reconcileDraft(draft, previous, next) {
    const oldNodes = nodes(previous.tree);
    const newNodes = nodes(next.tree);
    const oldCardPath = (ref) => oldNodes.find((n) => n.id === previous.placements[ref])?.label;
    const parts = draft.proposedCards || [draft];
    parts.forEach((pc) => {
      const ref = pc.targetCardRef || draft.targetCardRef;
      const picked = nodeForPath(pc.hierarchyPath, oldNodes) || nodeForPath(pc.hierarchyPathLabel, oldNodes);
      const baseline = pc.baseHierarchyPath || draft.baseHierarchyPath || oldCardPath(ref);
      const explicit = pc.sectionChanges?.hierarchy?.proposed || draft.sectionChanges?.hierarchy?.proposed;
      const intended = explicit?.length || (ref && picked && picked.id !== nodeForPath(baseline, oldNodes)?.id);
      const id = ref && !intended ? next.placements[ref] : picked?.id;
      const target = newNodes.find((n) => n.id === id);
      if (target && target.id !== "root") {
        pc.hierarchyPath = clone(target.path);
        pc.hierarchyPathLabel = target.label;
      }
      if (ref && next.placements[ref]) pc.baseHierarchyPath = newNodes.find((n) => n.id === next.placements[ref]).label;
      pc.matchCache = null;
      const change = pc.sectionChanges?.hierarchy;
      if (change?.proposed) change.proposed = clone(nodeForPath(change.proposed, newNodes)?.path || change.proposed);
    });
    const change = draft.sectionChanges?.hierarchy;
    if (change?.proposed) change.proposed = clone(nodeForPath(change.proposed, newNodes)?.path || change.proposed);
    if (draft.proposedCards?.length) draft.hierarchyPathLabel = draft.proposedCards[0].hierarchyPathLabel || "";
    if (draft.targetCardRef && next.placements[draft.targetCardRef]) draft.baseHierarchyPath = newNodes.find((n) => n.id === next.placements[draft.targetCardRef]).label;
    if (draft.origin?.card && next.placements[draft.origin.ref]) draft.origin.card.path = newNodes.find((n) => n.id === next.placements[draft.origin.ref]).label;
    return draft;
  }

  function applyRuntime() {
    const selectedId = currentOrbitNode.id;
    const returnId = cardReturnPath.at(-1)?.id;
    Object.assign(hierarchy, clone(state.tree));
    KnowledgeSearch.invalidate();
    const list = nodes();
    cards.forEach((c) => { c.path = list.find((n) => n.id === state.placements[c.ref]).label; });
    const liveCard = (c) => cards.find((live) => live.ref === c?.ref) || c;
    savedCards = savedCards.map(liveCard);
    currentOpenCard = liveCard(currentOpenCard);
    if (savedReviewReturnState) savedReviewReturnState.card = liveCard(savedReviewReturnState.card);
    if (wfState) {
      wfState.targetCard = liveCard(wfState.targetCard);
      if (wfState.updateOrigin) wfState.updateOrigin.card = liveCard(wfState.updateOrigin.card);
      if (wfState.draft?.origin) wfState.draft.origin.card = liveCard(wfState.draft.origin.card);
    }
    const found = findNode(hierarchy, selectedId, []) || { node: hierarchy, path: [hierarchy] };
    currentOrbitNode = found.node;
    orbitPath = found.path;
    currentOrbitCardList = directCardsForNode(currentOrbitNode.id);
    cardReturnPath = findNode(hierarchy, returnId, [])?.path || [hierarchy];
    state.scopes.forEach((s, i) => Object.assign(currentInformation.changes[i] || {}, s));
    persistSavedCards();
  }

  return {
    get error() { return error; },
    get persisted() { return !!state && raw !== null && !error; },
    init() {
      try {
        const list = nodes(hierarchy);
        raw = localStorage.getItem(key);
        state = raw ? normalizeWorkflowKeys(JSON.parse(raw)) : { schema: 1, revision: 0, tree: clone(hierarchy),
          placements: Object.fromEntries(cards.map((c) => [c.ref, nodeForPath(c.path, list)?.id || ""])),
          scopes: currentInformation.changes.map(({ sector, subcategory }) => ({ sector, subcategory })),
          archives: [], changes: [], workflows: legacyWorkflows() };
        checkState(state);
        applyRuntime();
      } catch (e) { state = null; error = `Hierarchy storage: ${e.message}`; }
    },
    nodes() { return nodes(state?.tree || hierarchy); },
    childLevel(level) { return levels[level]; },
    impact(id) { fresh(); return impact(id); },
    requests() { fresh(); return clone(state.changes).reverse(); },
    archived() { fresh(); return clone(state.archives); },
    preview(change) { requireManager(); return plan(change).preview; },
    readWorkflow(k, fallback) { fresh(); return clone(state.workflows[k] ?? fallback); },
    snapshotWorkflow(workflowKey, fallback) {
      try {
        const text = localStorage.getItem(key);
        if (text == null) return fallback;
        const snapshot = JSON.parse(text);
        return Array.isArray(snapshot?.workflows?.[workflowKey]) ? clone(snapshot.workflows[workflowKey]) : fallback;
      } catch { return fallback; }
    },
    writeWorkflow(k, value) {
      fresh();
      const next = clone(state);
      next.workflows[k] = clone(value);
      save(next);
    },
    pathFor(record) { return (state && effectiveNode(record)?.label) || record.resolvedHierarchyPath || record.hierarchyPathLabel || record.baseHierarchyPath || ""; },
    validPath(path) {
      const clean = (path || []).filter((n) => n.id !== "root");
      const found = nodeForPath(clean, nodes(state?.tree || hierarchy));
      return !!found && found.id !== "root" && found.path.length === clean.length && found.path.every((n, i) => n.id === clean[i].id);
    },
    validRequest(record) { const node = state && effectiveNode(record); return !!node && node.id !== "root" && (!record.suggestedTopic?.parentNodeId || !!nodes().find((n) => n.id === record.suggestedTopic.parentNodeId)); },
    placementFor(ref) { fresh(); return (state && state.placements && state.placements[ref]) || ""; },
    place(entries) {
      requireManager();
      const list = nodes();
      const items = Array.isArray(entries) ? entries : [entries];
      const next = clone(state);
      const applied = [];
      let changed = false;
      items.forEach((item) => {
        const { ref, pathLabel } = item || {};
        const node = nodeForPath(pathLabel, list);
        if (!node || node.id === "root") throw new Error(`Publishing location not found: ${pathLabel}`);
        if (next.placements[ref] !== node.id) { next.placements[ref] = node.id; changed = true; }
        applied.push({ ref, nodeId: node.id });
      });
      if (changed) save(next);
      return applied;
    },
    request(change) {
      requireManager();
      const { preview } = plan(change);
      const next = clone(state);
      const record = { ...preview, id: `HC-${crypto.randomUUID()}`, status: "PENDING", createdAt: new Date().toISOString(), actor: CURRENT_MANAGER, fingerprint: fingerprint() };
      next.changes.push(record);
      save(next);
      return clone(record);
    },
    cancel(id) {
      requireManager();
      const next = clone(state);
      const record = next.changes.find((r) => r.id === id && r.status === "PENDING");
      if (!record) throw new Error("This change is no longer pending.");
      record.status = "CANCELLED";
      record.decidedAt = new Date().toISOString();
      delete record.fingerprint;
      save(next);
    },
    accept(id, confirmed) {
      requireManager();
      if (confirmed !== true) throw new Error("Confirm the reviewed locations before accepting.");
      const record = state.changes.find((r) => r.id === id && r.status === "PENDING");
      if (!record) throw new Error("This change is no longer pending.");
      if (record.fingerprint !== fingerprint()) throw new Error("Cards, requests or drafts changed since this preview. Cancel it and review a fresh change before accepting.");
      const { next, preview } = plan(record.change);
      const now = new Date().toISOString();
      const after = nodes(next.tree);
      const before = nodes();
      next.workflows[WorkflowStorage.KEYS.agentDrafts] = next.workflows[WorkflowStorage.KEYS.agentDrafts].map((d) => reconcileDraft(d, state, next));
      const unsaved = activeDraft() ? reconcileDraft(clone(activeDraft()), state, next) : null;
      next.workflows[WorkflowStorage.KEYS.requests].forEach((r) => {
        if (!["SUBMITTED", "IN_REVIEW"].includes(r.status)) return;
        const to = effectiveNode(r, next);
        const from = effectiveNode(r, state);
        if (to && from?.label !== to.label) {
          r.resolvedHierarchyNodeId = to.id;
          r.resolvedHierarchyPath = to.label;
          r.hierarchyNotice = { changeId: id, from: from?.label || r.hierarchyPathLabel, to: to.label, at: now };
        }
      });
      next.workflows[WorkflowStorage.KEYS.managerDrafts].forEach((d) => {
        if (["PUBLISHED", "ARCHIVED", "DISCARDED"].includes(d.status)) return;
        const old = nodeForPath(d.resolvedHierarchyPath, before);
        const targetId = d.targetCardRef && (!old || old.id === state.placements[d.targetCardRef]) ? next.placements[d.targetCardRef] : old?.id;
        const to = after.find((n) => n.id === targetId);
        if (to && to.label !== d.resolvedHierarchyPath) {
          d.hierarchyNotice = { changeId: id, from: d.resolvedHierarchyPath, to: to.label, at: now };
          d.resolvedHierarchyPath = to.label;
        }
      });
      next.scopes.forEach((s) => {
        const sub = after.find((n) => n.id === s.subcategory);
        if (sub) s.sector = sub.path[0].id;
      });
      const accepted = next.changes.find((r) => r.id === id);
      Object.assign(accepted, preview, { status: "ACCEPTED", decidedAt: now, actor: CURRENT_MANAGER });
      delete accepted.fingerprint;
      next.workflows[WorkflowStorage.KEYS.audit].push({ id: `EVT-${crypto.randomUUID()}`, eventType: "HIERARCHY_CHANGE_ACCEPTED", actor: CURRENT_MANAGER, timestamp: now, metadata: { changeId: id, ...preview } });
      save(next);
      if (unsaved) wfState.draft = unsaved;
      applyRuntime();
      populateSectorDropdown();
      renderOrbit();
      renderCurrentInfo();
      renderSavedCards();
      return clone(accepted);
    },
  };
})();

const treeManagerUi = { action: "", requestId: "", drop: null };
let treeDragPayload = null;
const treeCheckedCards = new Set();
let treeKeywordQuery = "";
let treeFilterQuery = "";
let treeApplied = null; // { text, undo } — the last drag/drop result, with a one-tap undo.

function treeDirectCards(nodeId) {
  if (nodeId === "root") return [];
  return typeof directCardsForNode === "function" ? directCardsForNode(nodeId) : [];
}

function treeBranchCards(nodeId) {
  return typeof cardsForNode === "function" ? cardsForNode(nodeId) : [];
}

function treeCountText(count, word) {
  return `${count} ${word}${count === 1 ? "" : "s"}`;
}

// A section row and its empty state used to disagree: the row counted every card
// in the branch, while the empty state only talked about cards placed directly
// in that exact section. This wording keeps those two facts separate and visible.
function treeSectionSummary(directCount, nestedCount, childCount) {
  const parts = [directCount ? `${treeCountText(directCount, "card")} placed here` : "No cards placed here"];
  if (nestedCount) parts.push(`${treeCountText(nestedCount, "card")} in the ${treeCountText(childCount, "section")} below`);
  else if (childCount) parts.push(treeCountText(childCount, "section"));
  return parts.join(" · ");
}

function treeDirectEmptyText(nestedCount, manager) {
  if (nestedCount) return `No cards placed directly here — ${treeCountText(nestedCount, "card")} ${nestedCount === 1 ? "sits" : "sit"} in the sections below.`;
  return manager ? "No cards placed directly here yet — drag cards in." : "No cards placed directly here.";
}

function treeNodeName(nodeId) {
  const node = HierarchyManager.nodes().find((n) => n.id === nodeId);
  return node ? node.label : nodeId;
}

function treeCardText(card) {
  return [card.ref, card.title, card.summary, (card.keywords || []).join(" "), (card.tags || []).join(" ")].join(" ").toLowerCase();
}

function clearTreeDropHighlight() {
  const panel = $("#treePanel");
  if (!panel) return;
  $$(".is-drop-valid, .is-drop-blocked", panel).forEach((row) => row.classList.remove("is-drop-valid", "is-drop-blocked"));
  $$(".is-hot, .is-blocked", panel).forEach((row) => row.classList.remove("is-hot", "is-blocked"));
  const board = panel.querySelector(".tree-board");
  if (board) board.classList.remove("is-dragging", "is-section-drag");
  const status = $("#treeDragStatus");
  if (status) { status.hidden = true; status.textContent = ""; status.removeAttribute("data-state"); }
}

// A cheap structural check used while dragging. It must not write or preview, so
// hover feedback stays fast. The authoritative check still runs in HierarchyManager.
function treeDropQuickState(payload, targetId) {
  const list = HierarchyManager.nodes();
  const target = list.find((n) => n.id === targetId);
  if (!target) return { valid: false, reason: "That section is no longer available." };
  if (!payload) return { valid: false, reason: "Drag a section or a card first." };
  if (payload.kind === "card") {
    if (target.id === "root") return { valid: false, reason: "Cards must belong to a sector or a section, not the Hub root." };
    if (payload.fromNodeId === target.id) return { valid: false, reason: "This card is already in that section." };
    return { valid: true, reason: "" };
  }
  if (payload.kind === "cards") {
    if (target.id === "root") return { valid: false, reason: "Cards must belong to a sector or a section, not the Hub root." };
    const moving = (payload.refs || []).filter((ref) => HierarchyManager.placementFor(ref) !== target.id);
    if (!moving.length) return { valid: false, reason: "Those cards are already in that section." };
    return { valid: true, reason: "" };
  }
  const source = list.find((n) => n.id === payload.nodeId);
  if (!source) return { valid: false, reason: "That section is no longer available." };
  if (source.id === target.id) return { valid: false, reason: "A section cannot be dropped onto itself." };
  if (target.path.some((p) => p.id === source.id)) return { valid: false, reason: "A section cannot move inside one of its own child sections." };
  const expected = HierarchyManager.childLevel(target.level);
  const moveBlocked = [];
  if (expected !== source.level) moveBlocked.push(`A ${source.level} can only move under a section that holds ${source.level}s; “${target.label}” holds ${expected}s.`);
  if (source.parentId === target.id) moveBlocked.push("The whole section is already there.");
  if (list.some((n) => n.parentId === target.id && n.id !== source.id && n.name.toLowerCase() === source.name.toLowerCase())) moveBlocked.push(`“${target.label}” already has a section called “${source.name}”.`);
  const relocateOk = target.id !== "root" && treeBranchCards(source.id).length > 0;
  if (!moveBlocked.length || relocateOk) return { valid: true, reason: "" };
  return { valid: false, reason: moveBlocked[0] || (treeBranchCards(source.id).length ? "Choose a different destination." : "This section has no cards to move.") };
}

// ---------- drag-first moving ------------------------------------------------
// A drop applies immediately (the Manager is authorised) and records the normal
// hierarchy audit entry. "Undo" applies the inverse move, so nothing feels final.

function treeOriginsFor(refs) {
  const groups = new Map();
  refs.forEach((ref) => {
    const from = HierarchyManager.placementFor(ref);
    if (!from) return;
    if (!groups.has(from)) groups.set(from, []);
    groups.get(from).push(ref);
  });
  return groups;
}

function treeMoveBackChanges(groups, destinationId) {
  const changes = [];
  groups.forEach((refs, fromId) => {
    if (!fromId || fromId === destinationId || !refs.length) return;
    changes.push(refs.length === 1
      ? { type: "moveCard", ref: refs[0], destinationId: fromId }
      : { type: "moveCards", refs: refs.slice(), destinationId: fromId });
  });
  return changes;
}

function treeApplyNow(change, undoChanges, text) {
  let record;
  try {
    HierarchyManager.preview(change);
    record = HierarchyManager.request(change);
    HierarchyManager.accept(record.id, true);
  } catch (e) {
    showToast(e.message);
    return false;
  }
  treeApplied = {
    text,
    undo: () => {
      let failed = 0;
      undoChanges.forEach((undo) => {
        try { const recordBack = HierarchyManager.request(undo); HierarchyManager.accept(recordBack.id, true); }
        catch { failed += 1; }
      });
      if (failed) {
        treeApplied = { text: `Undo only partly finished (${failed} blocked). Review the tree before moving again.`, undo: null };
        return false;
      }
      treeApplied = null;
      return true;
    },
  };
  return true;
}

function treeFocusDestination(destinationId) {
  treeSelected = destinationId;
  const node = HierarchyManager.nodes().find((n) => n.id === destinationId);
  (node ? node.path : []).forEach((part) => treeExpanded.add(part.id));
  treeExpanded.add(destinationId);
  treeExpanded.add("root");
}

// After a drop the board re-renders. On a phone the confirmation can sit far
// above the current scroll position, so bring the Undo bar back into view.
function revealTreeApplied() {
  const bar = $("#treePanel .tree-applied-bar");
  if (bar) bar.scrollIntoView({ block: "nearest" });
}

function treeApplyCardMove(refs, destinationId) {
  const clean = [...new Set(refs)].filter((ref) => cards.some((card) => card.ref === ref));
  if (!clean.length) { showToast("Choose at least one card to move."); return false; }
  const groups = treeOriginsFor(clean);
  const change = clean.length === 1
    ? { type: "moveCard", ref: clean[0], destinationId }
    : { type: "moveCards", refs: clean, destinationId };
  const destName = treeNodeName(destinationId);
  const ok = treeApplyNow(change, treeMoveBackChanges(groups, destinationId), `Moved ${clean.length} card${clean.length === 1 ? "" : "s"} to “${destName}”.`);
  if (!ok) return false;
  treeCheckedCards.clear();
  treeKeywordQuery = "";
  treeManagerUi.action = ""; treeManagerUi.requestId = ""; treeManagerUi.drop = null;
  treeFocusDestination(destinationId);
  renderTree();
  revealTreeApplied();
  return true;
}

function treeApplySectionDrop(payload, destinationId, cardsOnly) {
  const list = HierarchyManager.nodes();
  const source = list.find((node) => node.id === payload.nodeId);
  if (!source) { showToast("That section is no longer available."); return; }
  const destName = treeNodeName(destinationId);
  if (cardsOnly) {
    const refs = treeBranchCards(source.id).map((card) => card.ref);
    if (!refs.length) { showToast("That section has no cards to move. Drag the section itself instead."); return; }
    const groups = treeOriginsFor(refs);
    const change = { type: "relocate", nodeId: source.id, destinationId, cardRefs: refs };
    if (!treeApplyNow(change, treeMoveBackChanges(groups, destinationId), `Moved ${refs.length} card${refs.length === 1 ? "" : "s"} out of “${source.name}” into “${destName}”.`)) return;
  } else {
    const change = { type: "move", nodeId: source.id, destinationId };
    if (!treeApplyNow(change, [{ type: "move", nodeId: source.id, destinationId: source.parentId }], `Moved “${source.name}” into “${destName}”.`)) return;
  }
  treeManagerUi.action = ""; treeManagerUi.requestId = ""; treeManagerUi.drop = null;
  treeFocusDestination(destinationId);
  renderTree();
  revealTreeApplied();
}

function treeUndoApplied() {
  if (!treeApplied || !treeApplied.undo) return;
  const undo = treeApplied.undo;
  treeApplied = null;
  let ok = false;
  try { ok = undo() !== false; } catch (e) { showToast(e.message); }
  renderTree();
  if (ok) showToast("Move undone. Card content was never changed.");
}

// ---------- the move board ---------------------------------------------------

function renderHierarchyTree() {
  const manager = currentWorkspace === "manager" && authorizedManager;
  const list = HierarchyManager.nodes();
  if (!list.some((node) => node.id === treeSelected)) treeSelected = "root";
  [...treeCheckedCards].forEach((ref) => { if (!cards.some((card) => card.ref === ref)) treeCheckedCards.delete(ref); });
  let changes = [], archived = [], storageError = HierarchyManager.error;
  if (manager && !storageError) {
    try { changes = HierarchyManager.requests(); archived = HierarchyManager.archived(); }
    catch (e) { storageError = e.message; }
  }

  const filter = treeFilterQuery.trim().toLowerCase();
  const matchesCard = (card) => !filter || treeCardText(card).includes(filter);
  const matchesNode = (node) => !filter
    || [node.name, node.label, node.orbitLabel, node.level].join(" ").toLowerCase().includes(filter);
  const zoneMatches = (node) => matchesNode(node)
    || treeDirectCards(node.id).some(matchesCard)
    || (node.children || []).some(zoneMatches);

  let visibleCards = 0, visibleZones = 0;

  const chip = (card, nodeId) => {
    const selected = treeCheckedCards.has(card.ref);
    const inner = `${manager ? `<input class="tree-chip-check" type="checkbox" data-tree-card-check="${escapeHtml(card.ref)}" ${selected ? "checked" : ""} aria-label="Select ${escapeHtml(card.ref)} for a move">` : ""}
      <span class="tree-chip-ref">${escapeHtml(card.ref)}</span>
      <span class="tree-chip-title">${escapeHtml(card.title)}</span>`;
    if (!manager) {
      return `<span class="tree-chip is-readonly" data-chip-text="${escapeHtml(treeCardText(card))}" title="${escapeHtml(card.title)}">${inner}</span>`;
    }
    return `<label class="tree-chip${selected ? " is-selected" : ""}" draggable="true" data-tree-card="${escapeHtml(card.ref)}" data-tree-card-parent="${escapeHtml(nodeId)}" data-chip-text="${escapeHtml(treeCardText(card))}" title="Drag ${escapeHtml(card.ref)} into another section, or tap to select it for a group move.">${inner}</label>`;
  };

  const build = (node, depth) => {
    const children = node.children || [];
    const allDirect = treeDirectCards(node.id);
    const matchingDirect = filter ? allDirect.filter(matchesCard) : allDirect;
    const showAllDirect = filter && !matchingDirect.length && matchesNode(node);
    const direct = showAllDirect ? allDirect : matchingDirect;
    const keepChildren = filter ? children.filter(zoneMatches) : children;
    if (filter && !zoneMatches(node)) return "";
    const open = filter ? true : treeExpanded.has(node.id);
    const branchCount = treeBranchCards(node.id).length;
    const directCount = allDirect.length;
    const nestedCount = Math.max(0, branchCount - directCount);
    const emptyText = filter ? "No cards match here." : treeDirectEmptyText(nestedCount, manager);
    visibleCards += direct.length;
    visibleZones += 1;
    const canDrag = manager && node.id !== "root";
    return `
      <li class="tree-zone${open ? " is-open" : ""}" data-drop-node="${escapeHtml(node.id)}" data-tree-zone="${escapeHtml(node.id)}">
        <div class="tree-zone-row">
          ${canDrag ? `<span class="tree-grip" draggable="true" tabindex="0" role="button" data-tree-node="${escapeHtml(node.id)}" aria-label="Drag ${escapeHtml(node.name)} section to move it" title="Drag this section to move it, or drop another section here">⠿</span>` : `<span class="tree-grip is-static" aria-hidden="true">•</span>`}
          <button class="tree-zone-main${treeSelected === node.id ? " is-selected" : ""}" type="button" data-tree-node="${escapeHtml(node.id)}" aria-pressed="${treeSelected === node.id}"${canDrag ? ' draggable="true" title="Drag to move this section. Click to open its details."' : ""}>
            <span class="tree-level">${escapeHtml(node.level)}</span>
            <strong>${escapeHtml(node.name)}</strong>
            <small>${escapeHtml(treeSectionSummary(directCount, nestedCount, children.length))}</small>
          </button>
          ${children.length || direct.length ? `<button class="tree-caret" type="button" data-tree-toggle="${escapeHtml(node.id)}" aria-label="${open ? "Collapse" : "Expand"} ${escapeHtml(node.name)}" aria-expanded="${open}">${open ? "−" : "+"}</button>` : `<span class="tree-caret tree-caret-empty"></span>`}
        </div>
        <div class="tree-zone-body"${open ? "" : " hidden"}>
          ${manager ? `<div class="tree-drop-band" data-drop-cards="${escapeHtml(node.id)}"><span>↳ Drop here to move only this section’s cards</span></div>` : ""}
          <div class="tree-chips">${direct.length ? direct.map((card) => chip(card, node.id)).join("") : `<p class="tree-zone-empty">${escapeHtml(emptyText)}</p>`}</div>
          ${keepChildren.length ? `<ul class="tree-zones tree-zones-child">${keepChildren.map((child) => build(child, depth + 1)).join("")}</ul>` : ""}
        </div>
      </li>`;
  };

  const topLevel = (((list.find((node) => node.id === "root") || {}).children) || hierarchy.children || []).filter((node) => !filter || zoneMatches(node));
  const board = topLevel.map((node) => build(node, 0)).join("");
  const selectedCount = treeCheckedCards.size;
  const wholeTreeCards = treeBranchCards("root").length;
  const boardCountText = filter
    ? `${treeCountText(visibleCards, "matching card")} · ${treeCountText(visibleZones, "section")} shown`
    : `${treeCountText(wholeTreeCards, "card")} in the whole tree · ${treeCountText(visibleZones, "section")} shown`;

  const bulkBar = manager ? `
    <div class="tree-selection-bar${selectedCount ? " is-active" : ""}" id="treeSelectionBar"${selectedCount ? "" : " hidden"}>
      <strong>${selectedCount} card${selectedCount === 1 ? "" : "s"} selected</strong>
      <button class="button button-primary" type="button" data-tree-move-checked>Choose destination</button>
      <button class="button button-quiet" type="button" data-tree-keyword-move>Move by word</button>
      <button class="button button-quiet" type="button" data-tree-clear-checked>Clear</button>
    </div>` : "";

  const appliedBar = treeApplied ? `
    <div class="tree-applied-bar" role="status">
      <span>${escapeHtml(treeApplied.text)}</span>
      ${treeApplied.undo ? `<button class="button button-primary" type="button" data-tree-undo>Undo</button>` : ""}
      <button class="button button-quiet" type="button" data-tree-dismiss-applied aria-label="Dismiss move notice">✕</button>
    </div>` : "";

  $("#treePanel").innerHTML = `
    <div class="tree-board${treeDragPayload ? " is-dragging" : ""}${treeDragPayload?.kind === "section" ? " is-section-drag" : ""}">
      <div class="tree-board-head">
        <label class="tree-filter">
          <span aria-hidden="true">⌕</span>
          <input id="treeFilter" type="search" placeholder="Filter cards or sections" value="${escapeHtml(treeFilterQuery)}" autocomplete="off">
        </label>
        <span class="tree-board-count" title="Counts every card in the hierarchy, including cards inside collapsed sections.">${escapeHtml(boardCountText)}</span>
        ${manager && (filter || selectedCount) ? `<button class="button button-quiet tree-select-all" type="button" data-tree-select-shown>Select shown</button>` : ""}
      </div>
      <p id="treeDragStatus" class="tree-drag-status" role="status" hidden></p>
      ${appliedBar}
      ${bulkBar}
      ${manager ? `<p class="tree-board-hint"><span class="tree-hint-chip">Drag a card</span> to any section, <span class="tree-hint-chip">drag a whole section</span> by its ⠿ handle, or <span class="tree-hint-chip">tap cards</span> to select several and choose a destination. Every move can be undone.</p>` : `<p class="tree-board-hint">Read-only hierarchy. Switch to Manager View to move cards and sections.</p>`}
      ${manager ? `<div class="tree-drop-legend"><span class="tree-legend-dot valid"></span> valid drop <span class="tree-legend-dot blocked"></span> blocked (reason shown while dragging)${filter ? ` <span class="tree-legend-filter">Filter: “${escapeHtml(treeFilterQuery.trim())}”</span>` : ""}</div>` : ""}
      <ul class="tree-zones tree-zones-root">${board || `<li class="tree-zone-empty">No section or card matches “${escapeHtml(treeFilterQuery.trim())}”.</li>`}</ul>
      ${manager ? `
      <section class="tree-history"><h2>Hierarchy change requests <span class="type-label">${changes.filter((record) => record.status === "PENDING").length} pending</span></h2><p>Each drag is applied immediately and recorded here for the audit trail. Card approval requests remain separate.</p>
      ${changes.length ? changes.filter((record) => record.status === "PENDING").concat(changes.filter((record) => record.status !== "PENDING").slice(0, 8)).map((record) => `<button class="tree-history-row" type="button" data-tree-request="${escapeHtml(record.id)}"><strong>${escapeHtml(treeChangeLabel(record.change.type))}: ${escapeHtml(record.sourceLabel)}</strong><small>${escapeHtml(record.status)} / ${record.affectedCards.length} card location(s)</small></button>`).join("") : "<small>No hierarchy changes yet.</small>"}</section>
      ${archived.length ? `<details class="tree-history"><summary>Closed sections (${archived.length})</summary>${archived.map((node) => `<button class="tree-history-row" type="button" data-tree-restore="${escapeHtml(node.id)}"><strong>${escapeHtml(node.label)}</strong><small>Restore this empty section</small></button>`).join("")}</details>` : ""}` : ""}
    </div>`;

  $("#treeStorageError").hidden = !storageError;
  $("#treeStorageError").textContent = storageError;
  $("#treeModeHint").textContent = manager
    ? "Every card and scenario in one tree. Counts show what is placed directly in a section versus what sits in the sections below. Expand all to see every card; drag cards or a section and every move can be undone."
    : "Read-only hierarchy. Every card is shown by its exact section. Changes are available in Manager View.";

  const panel = $("#treePanel");
  panel.oninput = (event) => {
    if (event.target.id !== "treeFilter") return;
    const caret = event.target.selectionStart;
    treeFilterQuery = event.target.value;
    renderHierarchyTree();
    const next = $("#treeFilter");
    if (next) {
      next.focus();
      const at = Math.min(caret ?? next.value.length, next.value.length);
      try { next.setSelectionRange(at, at); } catch { /* search inputs may not expose a selection */ }
    }
  };
  panel.onclick = (event) => {
    const check = event.target.closest("[data-tree-card-check]");
    if (check) {
      if (check.checked) treeCheckedCards.add(check.dataset.treeCardCheck);
      else treeCheckedCards.delete(check.dataset.treeCardCheck);
      renderHierarchyTree();
      return;
    }
    if (event.target.closest("[data-tree-undo]")) { treeUndoApplied(); return; }
    if (event.target.closest("[data-tree-dismiss-applied]")) { treeApplied = null; renderTree(); return; }
    if (event.target.closest("[data-tree-select-shown]")) {
      $$("[data-chip-text]", panel).forEach((chipEl) => {
        const input = chipEl.querySelector("[data-tree-card-check]");
        if (input) treeCheckedCards.add(input.dataset.treeCardCheck);
      });
      renderHierarchyTree();
      return;
    }
    const button = event.target.closest("button");
    if (!button) return;
    if (button.hasAttribute("data-tree-keyword-move")) {
      treeManagerUi.action = "keywordMove";
      treeManagerUi.requestId = ""; treeManagerUi.drop = null;
      treeKeywordQuery = "";
      renderHierarchyDetails(treeSelected);
      $("#treeKeywordInput")?.focus();
    } else if (button.hasAttribute("data-tree-move-checked")) {
      treeManagerUi.action = "pickDestination";
      treeManagerUi.requestId = ""; treeManagerUi.drop = null;
      renderHierarchyDetails(treeSelected);
      $("#treeDetailHeading")?.focus();
    } else if (button.hasAttribute("data-tree-clear-checked")) {
      treeCheckedCards.clear();
      treeManagerUi.action = ""; treeManagerUi.requestId = ""; treeManagerUi.drop = null;
      renderTree();
    } else if (button.dataset.treeToggle) {
      const id = button.dataset.treeToggle;
      treeExpanded.has(id) ? treeExpanded.delete(id) : treeExpanded.add(id);
      renderTree();
      panel.querySelector(`[data-tree-toggle="${CSS.escape(id)}"]`)?.focus();
    } else if (button.dataset.treeNode) {
      treeSelected = button.dataset.treeNode;
      treeManagerUi.action = ""; treeManagerUi.requestId = ""; treeManagerUi.drop = null;
      renderTree();
      $("#treeDetailHeading")?.focus();
    } else if (button.dataset.treeRequest) {
      treeManagerUi.requestId = button.dataset.treeRequest;
      treeManagerUi.action = ""; treeManagerUi.drop = null;
      renderHierarchyDetails(treeSelected);
      $("#treeDetailHeading")?.focus();
    } else if (button.dataset.treeRestore) {
      treeManagerUi.action = "restore"; treeManagerUi.requestId = ""; treeManagerUi.drop = null;
      treeManagerUi.restoreId = button.dataset.treeRestore;
      renderHierarchyDetails(treeSelected);
      $("#treeDestination")?.focus();
    }
  };
  panel.ondragstart = (event) => {
    if (!manager) return;
    const section = event.target.closest("[data-tree-node][draggable='true']");
    const cardEl = event.target.closest("[data-tree-card][draggable='true']");
    const element = section || cardEl;
    if (!element) return;
    treeDragPayload = cardEl
      ? (treeCheckedCards.has(cardEl.dataset.treeCard) && treeCheckedCards.size > 1
        ? { kind: "cards", refs: [...treeCheckedCards] }
        : { kind: "card", ref: cardEl.dataset.treeCard, fromNodeId: cardEl.dataset.treeCardParent })
      : { kind: "section", nodeId: section.dataset.treeNode };
    const board = panel.querySelector(".tree-board");
    if (board) {
      board.classList.add("is-dragging");
      if (treeDragPayload.kind === "section") board.classList.add("is-section-drag");
    }
    if (event.dataTransfer) {
      event.dataTransfer.effectAllowed = "move";
      try { event.dataTransfer.setData("text/plain", JSON.stringify(treeDragPayload)); } catch { /* dataTransfer may be locked down */ }
    }
    element.classList.add("is-dragging");
    const status = $("#treeDragStatus");
    if (status) {
      status.hidden = false;
      status.dataset.state = "active";
      status.textContent = treeDragPayload.kind === "section"
        ? `Moving section “${treeNodeName(treeDragPayload.nodeId)}”. Drop on a section to move it, or on a “cards only” band to move just its cards.`
        : treeDragPayload.kind === "cards"
          ? `Moving ${treeDragPayload.refs.length} selected cards. Drop on any section.`
          : `Moving ${treeDragPayload.ref}. Drop on any section.`;
    }
  };
  panel.ondragover = (event) => {
    if (!treeDragPayload) return;
    const zone = event.target.closest("[data-drop-node]");
    if (!zone) return;
    const targetId = zone.dataset.dropNode;
    const band = event.target.closest("[data-drop-cards]");
    const cardsOnly = !!band && treeDragPayload.kind === "section";
    let state = treeDropQuickState(treeDragPayload, targetId);
    if (cardsOnly) {
      const refs = treeDragPayload.kind === "section" ? treeBranchCards(treeDragPayload.nodeId) : [];
      state = targetId === "root"
        ? { valid: false, reason: "Cards must belong to a sector or a section, not the Hub root." }
        : refs.length
          ? { valid: true, reason: "" }
          : { valid: false, reason: "That section has no cards to move." };
    }
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = state.valid ? "move" : "none";
    $$(".is-drop-valid, .is-drop-blocked", panel).forEach((row) => row.classList.remove("is-drop-valid", "is-drop-blocked"));
    zone.classList.add(state.valid ? "is-drop-valid" : "is-drop-blocked");
    if (band) band.classList.add(state.valid ? "is-hot" : "is-blocked");
    const status = $("#treeDragStatus");
    if (status) {
      status.hidden = false;
      status.dataset.state = state.valid ? "valid" : "blocked";
      const moving = treeDragPayload.kind === "card"
        ? treeDragPayload.ref
        : treeDragPayload.kind === "cards"
          ? `${treeDragPayload.refs.length} selected card${treeDragPayload.refs.length === 1 ? "" : "s"}`
          : cardsOnly ? `the cards inside “${treeNodeName(treeDragPayload.nodeId)}”` : `section “${treeNodeName(treeDragPayload.nodeId)}”`;
      status.textContent = state.valid
        ? `Release to move ${moving} into “${treeNodeName(targetId)}”.`
        : `Blocked: ${state.reason}`;
    }
  };
  panel.ondragleave = (event) => {
    if (event.relatedTarget && panel.contains(event.relatedTarget)) return;
    clearTreeDropHighlight();
  };
  panel.ondragend = () => {
    treeDragPayload = null;
    $$(".is-dragging", panel).forEach((element) => element.classList.remove("is-dragging"));
    clearTreeDropHighlight();
  };
  panel.ondrop = (event) => {
    if (!treeDragPayload) return;
    const zone = event.target.closest("[data-drop-node]");
    if (!zone) return;
    event.preventDefault();
    const payload = treeDragPayload;
    const cardsOnly = !!event.target.closest("[data-drop-cards]") && payload.kind === "section";
    treeDragPayload = null;
    clearTreeDropHighlight();
    $$(".is-dragging", panel).forEach((element) => element.classList.remove("is-dragging"));
    const targetId = zone.dataset.dropNode;
    if (payload.kind === "section") treeApplySectionDrop(payload, targetId, cardsOnly);
    else treeApplyCardMove(payload.kind === "cards" ? payload.refs : [payload.ref], targetId);
  };
  renderHierarchyDetails(treeSelected);
}

function treeChangeLabel(type) {
  return ({ moveCard: "Move card", moveCards: "Move selected cards", move: "Move whole section", relocate: "Move cards", add: "Add section", edit: "Edit section", close: "Close section", restore: "Restore section" })[type] || type;
}

function treeImpactHtml(cardsToShow, requests = [], drafts = [], moving = false) {
  return `<section class="tree-impact"><h3>${moving ? "Card locations to confirm" : "Current cards in this section"} (${cardsToShow.length})</h3>
    <div class="tree-card-list">${cardsToShow.length ? cardsToShow.map((c) => `<article class="tree-card-row"><strong>${escapeHtml(c.ref)} / ${escapeHtml(c.title)}</strong><small>${moving ? "Current: " : ""}${escapeHtml(c.from || c.path)}</small>${c.to ? `<small class="tree-destination">Destination: ${escapeHtml(c.to)}</small>` : ""}</article>`).join("") : "<p>No cards are affected.</p>"}</div>
    ${requests.length || drafts.length ? `<div class="tree-warning" role="status"><strong>Active work needs attention</strong><p>${requests.length} pending card request(s), ${drafts.length} active draft(s). Submitted content is preserved; current locations are resolved separately. These references can prevent closure.</p>${requests.map((r) => `<button class="text-button" type="button" data-tree-open-request="${escapeHtml(r.id)}">Review ${escapeHtml(r.id)}: ${escapeHtml(r.title || "Card request")}</button>`).join("")}${drafts.map((d) => `<small>${escapeHtml(d.id)} / ${escapeHtml(d.title || "Active draft")}</small>`).join("")}</div>` : "<p class=\"wf-hint\">No pending card requests or active drafts refer to this section.</p>"}</section>`;
}

function renderHierarchyDetails(nodeId) {
  const host = $("#treeDetail");
  const manager = authorizedManager && currentWorkspace === "manager";
  const list = HierarchyManager.nodes();
  const node = list.find((n) => n.id === nodeId) || list[0];
  let imp;
  try { imp = HierarchyManager.impact(node.id); }
  catch (e) { host.innerHTML = `<h2>Hierarchy unavailable</h2><p role="alert">${escapeHtml(e.message)}</p>`; return; }
  if (!manager) { treeManagerUi.action = ""; treeManagerUi.requestId = ""; treeManagerUi.drop = null; }
  if (manager && treeManagerUi.action === "keywordMove") { renderTreeKeywordMove(host); return; }
  if (manager && treeManagerUi.action === "pickDestination") { renderTreePickDestination(host); return; }
  const action = treeManagerUi.action;
  const record = manager && treeManagerUi.requestId ? HierarchyManager.requests().find((r) => r.id === treeManagerUi.requestId) : null;
  const heading = (title, subtitle) => `<span class="eyebrow">${manager ? "Manager hierarchy" : "Shared hierarchy"}</span><h2 id="treeDetailHeading" tabindex="-1">${escapeHtml(title)}</h2><p class="tree-full-path">${escapeHtml(subtitle)}</p>`;
  const errors = '<p id="treeActionError" class="tree-warning" role="alert" hidden></p>';
  if (record) {
    host.innerHTML = `${heading(record.status === "PENDING" ? "Review and confirm" : `Change ${record.status.toLowerCase()}`, treeChangeLabel(record.change.type))}
      <dl><div><dt>Current location</dt><dd>${escapeHtml(record.sourceLabel)}</dd></div><div><dt>New location</dt><dd>${escapeHtml(record.destinationLabel)}</dd></div><div><dt>Child sections</dt><dd>${record.childCount} immediate child section(s)</dd></div></dl>
      <p>Card references, versions, files and approved content are not changed. Only the reviewed hierarchy/location changes are applied.</p>
      ${treeImpactHtml(record.affectedCards, record.requests, record.drafts, true)}${errors}
      ${record.status === "PENDING" ? `<form id="treeAcceptForm" class="tree-confirm"><label class="tree-confirm-check"><input id="treeConfirmLocations" type="checkbox" required> I have checked the affected cards, requests and destination above.</label><div class="action-row"><button class="button button-primary" type="submit">${["move", "relocate", "moveCard", "moveCards"].includes(record.change.type) ? "Accept move" : "Accept change"}</button><button class="button" data-tree-cancel-request type="button">Cancel request</button></div></form>` : '<button class="button" data-tree-back type="button">Back to section</button>'}`;
    $("#treeAcceptForm")?.addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        const accepted = HierarchyManager.accept(record.id, $("#treeConfirmLocations").checked);
        treeSelected = accepted.change.type === "add" ? accepted.change.newId : accepted.change.nodeId || "root";
        findNode(hierarchy, treeSelected, [])?.path.forEach((n) => treeExpanded.add(n.id));
        treeManagerUi.requestId = ""; treeManagerUi.action = ""; treeManagerUi.drop = null;
        renderTree();
        $("#treeDetailHeading")?.focus();
        showToast("Hierarchy change accepted and saved. Card content is unchanged.");
      } catch (e) { showTreeError(e); }
    });
    host.querySelector("[data-tree-cancel-request]")?.addEventListener("click", () => {
      try { HierarchyManager.cancel(record.id); treeManagerUi.requestId = ""; renderTree(); $("#treeDetailHeading")?.focus(); }
      catch (e) { showTreeError(e); }
    });
  } else if (manager && action) {
    const archived = action === "restore" ? HierarchyManager.archived().find((n) => n.id === treeManagerUi.restoreId) : null;
    const source = archived || node;
    const labels = { add: `Add ${HierarchyManager.childLevel(node.level).toLowerCase()}`, edit: "Edit section", move: "Move whole section", relocate: "Move cards out", close: "Close empty section", restore: "Restore section" };
    const choices = list.filter((n) => {
      if (action === "add") return n.id === node.id;
      if (action === "relocate") return n.id !== "root" && n.id !== node.id && !n.path.some((p) => p.id === node.id);
      if (action === "move" || action === "restore") return HierarchyManager.childLevel(n.level) === source.level && n.id !== source.id && !n.path.some((p) => p.id === source.id) && (action === "restore" || n.id !== node.parentId);
      return n.id === node.parentId;
    });
    host.innerHTML = `${heading(labels[action], source.label)}<form id="treeChangeForm" class="tree-change-form">
      ${["add", "edit"].includes(action) ? `<label>Section name<input id="treeNodeName" required maxlength="80" value="${escapeHtml(action === "edit" ? node.name : "")}" placeholder="Enter a clear section name"></label><label>Short Orbit label (optional)<input id="treeOrbitLabel" maxlength="40" value="${escapeHtml(action === "edit" ? node.orbitLabel || "" : "")}"></label>` : ""}
      ${action !== "close" ? `<label>${action === "relocate" ? "Move selected cards to" : "Confirm location"}<select id="treeDestination" required ${["add", "edit"].includes(action) ? "disabled" : ""}>${["move", "relocate", "restore"].includes(action) ? '<option value="">Choose a destination</option>' : ""}${choices.map((n) => `<option value="${escapeHtml(n.id)}">${escapeHtml(n.label)} (${escapeHtml(n.level)})</option>`).join("")}</select></label><p class="wf-hint">Choosing a location does not apply a change. Review it, then explicitly accept.</p>` : "<p>This empty section will be closed, not permanently deleted. You can restore it later.</p>"}
      ${action === "move" ? `<div class="tree-warning">The whole section, its ${imp.children.length} child section(s), and ${imp.cards.length} card(s) keep their identities and move together.</div>` : ""}
      ${action === "relocate" ? `<fieldset class="tree-card-selection"><legend>Select cards to move (${imp.cards.length})</legend>${imp.cards.map((c) => `<label><input type="checkbox" name="cardRef" value="${escapeHtml(c.ref)}" checked><span>${escapeHtml(c.ref)} / ${escapeHtml(c.title)}<small>${escapeHtml(c.path)}</small></span></label>`).join("")}</fieldset><p>Child sections stay where they are. Close or move them separately after their cards have moved.</p>` : ""}
      ${errors}<div class="action-row"><button class="button button-primary" type="submit">Review change</button><button class="button" data-tree-back type="button">Cancel</button></div></form>`;
    $("#treeChangeForm").addEventListener("submit", (event) => {
      event.preventDefault();
      try {
        const change = { type: action, nodeId: source.id, parentId: node.id, destinationId: $("#treeDestination")?.value || "", name: $("#treeNodeName")?.value || "", orbitLabel: $("#treeOrbitLabel")?.value || "" };
        if (action === "relocate") change.cardRefs = [...host.querySelectorAll('[name="cardRef"]:checked')].map((el) => el.value);
        const r = HierarchyManager.request(change);
        treeManagerUi.action = ""; treeManagerUi.requestId = r.id;
        renderTree(); $("#treeDetailHeading")?.focus();
      } catch (e) { showTreeError(e); }
    });
  } else {
    host.innerHTML = `${heading(node.name, node.label)}<p>${escapeHtml(node.level)} · ${treeCountText(imp.children.length, "child section")} · ${treeCountText(imp.cards.length, "card")} in this branch · ${treeCountText(treeDirectCards(node.id).length, "card")} placed directly here</p>
      ${manager ? `<div class="action-row tree-actions"><button class="button button-primary" data-tree-action="add" type="button">Add ${HierarchyManager.childLevel(node.level).toLowerCase()}</button>${node.id !== "root" ? `<button class="button" data-tree-action="edit" type="button">Edit</button><button class="button" data-tree-action="move" type="button" ${node.level === "Sector" ? "disabled title=\"Sectors belong to the Hub root\"" : ""}>Move section</button><button class="button" data-tree-action="relocate" type="button" ${imp.cards.length ? "" : "disabled"}>Move cards</button><button class="button tree-close" data-tree-action="close" type="button" ${imp.blockers.length ? 'disabled aria-describedby="treeCloseRules"' : ""}>Close section</button>` : ""}</div>${node.id !== "root" ? `<div id="treeCloseRules" class="${imp.blockers.length ? "tree-warning" : "tree-empty-ready"}"><strong>${imp.blockers.length ? "Closure blocked" : "Ready to close"}</strong><p>${imp.blockers.length ? imp.blockers.map(escapeHtml).join("<br>") : "No cards, child sections or active references remain."}</p></div>` : ""}` : "<p>Switch to Manager View to manage this hierarchy.</p>"}
      ${treeImpactHtml(imp.cards, manager ? imp.requests : [], manager ? imp.drafts : [])}${errors}`;
    host.querySelectorAll("[data-tree-action]").forEach((button) => button.addEventListener("click", () => {
      treeManagerUi.action = button.dataset.treeAction; treeManagerUi.requestId = "";
      renderHierarchyDetails(node.id);
      (host.querySelector("input, select") || $("#treeDetailHeading"))?.focus();
    }));
  }
  host.querySelectorAll("[data-tree-back]").forEach((b) => b.addEventListener("click", () => {
    treeManagerUi.action = ""; treeManagerUi.requestId = ""; treeManagerUi.drop = null;
    renderHierarchyDetails(node.id); $("#treeDetailHeading")?.focus();
  }));
  host.querySelectorAll("[data-tree-open-request]").forEach((b) => b.addEventListener("click", () => {
    if (currentWorkspace !== "manager" || !authorizedManager) return;
    wfManagerState.openRequestId = b.dataset.treeOpenRequest;
    activateView("requests");
  }));
}

function showTreeError(error) {
  const host = $("#treeActionError");
  host.hidden = false;
  host.textContent = error.message;
  host.scrollIntoView({ block: "nearest" });
}

function renderTreePickDestination(host) {
  const manager = authorizedManager && currentWorkspace === "manager";
  if (!manager) {
    host.innerHTML = `<h2>Move cards</h2><p>Switch to Manager View to move knowledge.</p>`;
    return;
  }
  const refs = [...treeCheckedCards];
  const back = () => {
    treeManagerUi.action = ""; treeManagerUi.requestId = ""; treeManagerUi.drop = null;
    renderTree();
    $("#treeDetailHeading")?.focus();
  };
  if (!refs.length) {
    host.innerHTML = `<span class="eyebrow">Manager hierarchy</span>
      <h2 id="treeDetailHeading" tabindex="-1">Choose a destination</h2>
      <p class="tree-full-path">No cards are selected.</p>
      <p class="wf-hint">Tick one or more cards in the move board, then choose “Choose destination”.</p>
      <div class="action-row"><button class="button" type="button" data-tree-back>Back to tree</button></div>`;
    host.querySelector("[data-tree-back]")?.addEventListener("click", back);
    return;
  }
  const sections = HierarchyManager.nodes().filter((n) => n.id !== "root");
  const currentIds = new Set(refs.map((ref) => HierarchyManager.placementFor(ref)));
  const names = refs.map((ref) => {
    const card = cards.find((c) => c.ref === ref);
    return `${ref}${card ? ` ${card.title}` : ""}`;
  });
  const shown = names.slice(0, 4).join(" · ") + (names.length > 4 ? ` · +${names.length - 4} more` : "");
  host.innerHTML = `<span class="eyebrow">Manager hierarchy</span>
    <h2 id="treeDetailHeading" tabindex="-1">Choose a destination</h2>
    <p class="tree-full-path">${refs.length} card${refs.length === 1 ? "" : "s"}: ${escapeHtml(shown)}</p>
    <p class="wf-hint">Tap a section to move the cards there. The move applies immediately and Undo is available in the tree.</p>
    <div class="tree-pick-list">${sections.map((section) => {
      const here = currentIds.size === 1 && currentIds.has(section.id);
      const branch = treeBranchCards(section.id).length;
      const direct = treeDirectCards(section.id).length;
      return `<button class="tree-pick" type="button" data-tree-pick="${escapeHtml(section.id)}"${here ? " disabled" : ""}>
        <span class="tree-pick-name">${escapeHtml(section.label)}</span>
        <span class="tree-pick-meta">${escapeHtml(section.level)} · ${treeCountText(direct, "card")} placed here · ${treeCountText(branch, "card")} in the branch${here ? " · cards are already here" : ""}</span>
      </button>`;
    }).join("")}</div>
    <div class="action-row"><button class="button" type="button" data-tree-back>Cancel</button></div>`;
  host.querySelectorAll("[data-tree-pick]").forEach((button) => button.addEventListener("click", () => {
    if (button.disabled) return;
    try {
      treeApplyCardMove(refs, button.dataset.treePick);
    } catch (e) {
      const error = $("#treeActionError");
      if (error) { error.hidden = false; error.textContent = e.message; }
      else showToast(e.message);
    }
  }));
  host.querySelector("[data-tree-back]")?.addEventListener("click", back);
}

function treeKeywordSearchText(card) {
  return [card.ref, card.title, card.summary, (card.keywords || []).join(" "), (card.tags || []).join(" ")].join(" ").toLowerCase();
}

function renderTreeKeywordMove(host) {
  const manager = authorizedManager && currentWorkspace === "manager";
  if (!manager) {
    host.innerHTML = `<h2>Move cards</h2><p>Switch to Manager View to move knowledge.</p>`;
    return;
  }
  const sections = HierarchyManager.nodes().filter((n) => n.id !== "root");
  const placementLabel = (ref) => {
    const id = HierarchyManager.placementFor(ref);
    return (sections.find((n) => n.id === id) || {}).label || "No section";
  };
  host.innerHTML = `<span class="eyebrow">Manager hierarchy</span>
    <h2 id="treeDetailHeading" tabindex="-1">Move cards by word</h2>
    <p class="tree-full-path">Find current cards, tick the ones to move, then choose a destination.</p>
    <p class="wf-hint">Try a keyword, part of a title, a reference like KH-0184, or a section name. The move applies immediately; use Undo in the tree to put cards back.</p>
    <form id="treeKeywordForm" class="tree-keyword-form">
      <label>Find cards<input id="treeKeywordInput" type="search" placeholder="e.g. reimbursement, Cigna, KH-0184" value="${escapeHtml(treeKeywordQuery)}" autocomplete="off"></label>
      <div class="tree-keyword-tools">
        <span id="treeKeywordCount" class="tree-keyword-count"></span>
        <button class="button button-quiet" type="button" data-tree-kw-all>Select all matches</button>
        <button class="button button-quiet" type="button" data-tree-kw-none>Clear selection</button>
      </div>
      <div class="tree-keyword-list" id="treeKeywordList">${cards.map((c) => `<label class="tree-keyword-row" data-kw-row data-kw-text="${escapeHtml(treeKeywordSearchText(c))}"><input type="checkbox" name="treeKeywordCard" value="${escapeHtml(c.ref)}" ${treeCheckedCards.has(c.ref) ? "checked" : ""}><span><b>${escapeHtml(c.ref)}</b> ${escapeHtml(c.title)}<small>${escapeHtml(placementLabel(c.ref))}</small></span></label>`).join("")}</div>
      <label>Move to<select id="treeKeywordDestination" required><option value="">Choose a destination</option>${sections.map((n) => `<option value="${escapeHtml(n.id)}">${escapeHtml(n.label)} (${escapeHtml(n.level)})</option>`).join("")}</select></label>
      <p id="treeKeywordError" class="tree-warning" role="alert" hidden></p>
      <div class="action-row"><button class="button button-primary" type="submit">Move cards now</button><button class="button" type="button" data-tree-kw-cancel>Cancel</button></div>
    </form>`;
  const form = $("#treeKeywordForm");
  const input = $("#treeKeywordInput");
  const rows = [...host.querySelectorAll("[data-kw-row]")];
  const syncCount = () => {
    const shown = rows.filter((r) => !r.hidden);
    const checked = rows.filter((r) => r.querySelector("input").checked);
    const count = $("#treeKeywordCount");
    if (count) count.textContent = `${shown.length} match${shown.length === 1 ? "" : "es"} · ${checked.length} selected`;
  };
  const filter = () => {
    const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    rows.forEach((r) => { r.hidden = terms.length ? !terms.every((t) => r.dataset.kwText.includes(t)) : false; });
    syncCount();
  };
  input.addEventListener("input", () => {
    // A new word starts a fresh selection so hidden cards can never be moved by accident.
    rows.forEach((r) => { r.querySelector("input").checked = false; });
    treeCheckedCards.clear();
    filter();
  });
  host.querySelector("[data-tree-kw-all]")?.addEventListener("click", () => {
    rows.forEach((r) => { if (!r.hidden) r.querySelector("input").checked = true; });
    syncCount();
  });
  host.querySelector("[data-tree-kw-none]")?.addEventListener("click", () => {
    rows.forEach((r) => { r.querySelector("input").checked = false; });
    treeCheckedCards.clear();
    syncCount();
  });
  rows.forEach((r) => r.querySelector("input").addEventListener("change", syncCount));
  filter();
  const fail = (message) => {
    const error = $("#treeKeywordError");
    if (!error) return;
    error.hidden = false;
    error.textContent = message;
    error.scrollIntoView({ block: "nearest" });
  };
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const refs = rows.filter((r) => r.querySelector("input").checked).map((r) => r.querySelector("input").value);
    if (!refs.length) { fail("Select at least one card to move."); return; }
    const destinationId = $("#treeKeywordDestination").value;
    if (!destinationId) { fail("Choose a destination section."); return; }
    try {
      treeApplyCardMove(refs, destinationId);
    } catch (e) { fail(e.message); }
  });
  host.querySelector("[data-tree-kw-cancel]")?.addEventListener("click", () => {
    treeManagerUi.action = ""; treeManagerUi.requestId = ""; treeManagerUi.drop = null;
    treeCheckedCards.clear(); treeKeywordQuery = "";
    renderTree();
    $("#treeDetailHeading")?.focus();
  });
}

