// Load before hierarchy-manager.js and app.js. Call invalidate() after card or hierarchy edits.
const KnowledgeSearch = (() => {
  const stopwords = new Set(["a", "an", "and", "are", "as", "at", "be", "by", "for", "from", "in", "is", "it", "of", "on", "or", "the", "to", "with"]);
  const refundAliases = new Set(["ru", "ref", "refu", "refund", "reim", "reimbursement"]);
  let cache = new WeakMap();

  function normalize(value) {
    return String(value == null ? "" : value).normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "").toLowerCase()
      .replace(/[^a-z0-9]+/g, " ").trim();
  }

  function tokens(query) {
    return [...new Set(normalize(query).split(" ").filter((word) => word && !stopwords.has(word)))].sort();
  }

  function segments(value) {
    return (Array.isArray(value) ? value.filter((part) => part?.id !== "root").map((part) => typeof part === "string" ? part : part.name) : String(value || "").split(/\s*(?:\/|>|\u203a)\s*/))
      .map(normalize).filter(Boolean);
  }

  function cardPath(card) {
    return segments(card.path || card.hierarchyPathLabel || card.hierarchyPath);
  }

  function inScope(card, nodeId = "root") {
    if (!card || card.archived === true || card.isArchived === true || card.approved === false || card.isApproved === false) return false;
    // Lifecycle "archived" is the Manager-facing flag used by the Published list;
    // it must also remove the card from approved search, not only from the list.
    if (card.lifecycleStatus === "archived") return false;
    if ([card.status, card.approvalStatus].some((status) => status != null && !["approved", "published", "active"].includes(normalize(status)))) return false;
    if (nodeId === "root") return true;
    if (typeof findNode !== "function" || typeof hierarchy === "undefined") return false;
    const found = findNode(hierarchy, nodeId, []);
    if (!found) return false;
    const prefix = segments(found.path);
    const path = cardPath(card);
    return prefix.length > 0 && prefix.length <= path.length && prefix.every((part, i) => part === path[i]);
  }

  function index(card) {
    if (cache.has(card)) return cache.get(card);
    const fields = [];
    function add(location, value, weight) {
      if (Array.isArray(value)) { value.forEach((item) => add(location, item, weight)); return; }
      if (typeof value !== "string" && typeof value !== "number") return;
      const words = normalize(value).split(" ").filter(Boolean);
      if (words.length) fields.push({ location, words: [...new Set(words)], weight });
    }
    add("reference", card.ref, 100);
    add("title", card.title, 90);
    add("keywords", card.keywords, 95);
    add("keywords", card.approvedKeywords, 95);
    add("hierarchy", cardPath(card), 60);
    add("orbit", card.orbitLabel, 60);
    add("orbit", card.orbitLabels, 60);
    // Resolve labels from the current hierarchy only at method invocation, never at load time.
    if (typeof hierarchy !== "undefined") {
      let node = hierarchy;
      for (const part of cardPath(card)) {
        node = (node?.children || []).find((child) => normalize(child.name) === part);
        if (!node) break;
        add("orbit", node.orbitLabel, 60);
      }
    }
    add("summary", card.summary, 20);
    // Whitelist visible content; never index IDs, URLs, uploaders, dates or arbitrary metadata.
    const visible = new Set(["title", "heading", "headings", "text", "content", "detail", "details", "label", "name", "columns", "rows", "cells", "value"]);
    const containers = new Set(["table", "tables", "flow", "flows", "path", "nodes", "edges", "dag", "attachments", "blocks", "paragraphs", "items", "children", "sections"]);
    function walk(value, location, seen = new WeakSet()) {
      if (!value || typeof value !== "object") { add(location, value, 8); return; }
      if (seen.has(value)) return;
      seen.add(value);
      if (Array.isArray(value)) { value.forEach((item) => walk(item, location, seen)); return; }
      for (const [key, item] of Object.entries(value)) {
        if (visible.has(key) || containers.has(key)) walk(item, `${location}.${key}`, seen);
        else if (key === "branches" && item && typeof item === "object") {
          Object.values(item).forEach((branch) => walk(branch, `${location}.branches`, seen));
        }
      }
    }
    walk(card.sections, "sections");
    const result = {
      fields,
      title: tokens(card.title).join(" "),
      structured: new Set(fields.filter((field) => field.weight >= 90).flatMap((field) => field.words)),
      keywords: new Set(fields.filter((field) => field.location === "keywords").flatMap((field) => field.words)),
    };
    cache.set(card, result);
    return result;
  }

  function oneEdit(a, b) {
    if (a.length < 5 || a[0] !== b[0] || Math.abs(a.length - b.length) > 1) return false;
    let i = 0, j = 0, edits = 0;
    while (i < a.length && j < b.length) {
      if (a[i] === b[j]) { i++; j++; continue; }
      if (++edits > 1) return false;
      if (a.length <= b.length) j++;
      if (a.length >= b.length) i++;
    }
    return edits + (a.length - i) + (b.length - j) <= 1;
  }

  function quality(token, word) {
    if (token === word) return 4;
    if (refundAliases.has(token) && (word === "refund" || word === "reimbursement")) return 3;
    if (word.startsWith(token)) return 2;
    return oneEdit(token, word) ? 1 : 0;
  }

  // Restrict matching to the approved, always-listed identification fields only.
  // Used by the Setup matcher so summary/body/orbit text can never inflate matches.
  function restrictedEntry(entry, allowed) {
    if (!allowed || !allowed.size) return entry;
    const fields = entry.fields.filter((field) => allowed.has(field.location));
    return {
      fields,
      title: entry.title,
      structured: new Set(fields.filter((field) => field.weight >= 90).flatMap((field) => field.words)),
      keywords: new Set(fields.filter((field) => field.location === "keywords").flatMap((field) => field.words)),
    };
  }

  function search({ query, queryTokens, scopeHierarchyNodeId = "root", cards = [], options } = {}) {
    // options.locations, when provided, restricts matching to the given field
    // locations (e.g. ["reference","title","keywords","hierarchy","aliases"]).
    const allowed = options && Array.isArray(options.locations) ? new Set(options.locations) : null;
    const terms = Array.isArray(queryTokens) ? tokens(queryTokens.join(" ")) : tokens(query);
    if (!terms.length) return [];
    const queryKey = terms.join(" ");
    const referenceKey = normalize(query).replace(/ /g, "");
    const results = [];
    for (const card of cards) {
      if (!inScope(card, scopeHierarchyNodeId)) continue;
      const entry = restrictedEntry(index(card), allowed);
      const matchedTokens = [], strongTokens = [];
      const locations = {};
      let strength = 0;
      for (const token of terms) {
        let best = 0, strong = false;
        const places = new Set();
        for (const field of entry.fields) {
          let matchQuality = 0;
          for (const word of field.words) matchQuality = Math.max(matchQuality, quality(token, word));
          if (!matchQuality) continue;
          places.add(field.location);
          strong ||= field.weight >= 60;
          best = Math.max(best, field.weight + matchQuality);
        }
        if (places.size) {
          matchedTokens.push(token);
          locations[token] = [...places].sort();
          if (strong) strongTokens.push(token);
          strength += best;
        }
      }
      const exactReference = /^kh\d+$/.test(referenceKey) && referenceKey === normalize(card.ref).replace(/ /g, "");
      const exactTitle = queryKey === entry.title;
      if (!matchedTokens.length && !exactReference) continue;
      const fullStrong = strongTokens.length === terms.length;
      const exactCombination = terms.length > 1 && terms.every((token) => entry.structured.has(token));
      const exactKeyword = terms.length === 1 && terms[0].length >= 3 && entry.keywords.has(terms[0]);
      const direct = exactReference || (terms.length === 1
        ? terms[0].length >= 3 && (exactTitle || exactKeyword)
        : fullStrong);
      // Separate ranking tiers make complete structured coverage dominate partial/body matches.
      const tier = exactReference ? 8 : fullStrong && exactTitle ? 7 : exactCombination ? 6 : fullStrong ? 5 : strongTokens.length ? 3 : 1;
      const score = tier * 1000000 + Math.round(strongTokens.length / terms.length * 100000)
        + Math.round(matchedTokens.length / terms.length * 10000) + Math.round(strength / terms.length);
      const reason = exactReference ? "Exact knowledge reference" : exactTitle && direct ? "Exact title (word order independent)"
        : exactKeyword ? "Exact approved keyword" : exactCombination ? "Exact structured keyword/title combination"
        : fullStrong ? "All query tokens match structured fields" : strongTokens.length ? "Partial structured match" : "Related section or summary content";
      results.push({ card, score, match: { type: direct ? "direct" : "related", reason }, matchedTokens, strongTokens, locations, exactReference, exactTitle });
    }
    const compare = (a, b) => a < b ? -1 : a > b ? 1 : 0;
    return results.sort((a, b) => b.score - a.score || compare(String(a.card.ref || ""), String(b.card.ref || ""))
      || compare(normalize(a.card.title), normalize(b.card.title)) || compare(cardPath(a.card).join("/"), cardPath(b.card).join("/")));
  }

  return Object.freeze({ normalize, tokens, search, inScope, invalidate() { cache = new WeakMap(); } });
})();
