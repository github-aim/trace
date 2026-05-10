// viewer/app.js

const TRACE_JSON_PATH = "../LLM_output/extension.trace.json";

const state = {
  trace: null,
  searchText: "",
  typeFilter: ""
};

async function main() {
  const response = await fetch(TRACE_JSON_PATH);

  if (!response.ok) {
    throw new Error(`Failed to load trace JSON: ${response.status}`);
  }

  state.trace = await response.json();

  document.getElementById("searchInput").addEventListener("input", (event) => {
    state.searchText = event.target.value.toLowerCase();
    render();
  });

  document.getElementById("typeFilter").addEventListener("change", (event) => {
    state.typeFilter = event.target.value;
    render();
  });

  render();
}

function render() {
  renderSummary();
  renderGraphInspector();
  renderRelationshipGraph();
  renderGroupedRows();
}

function renderSummary() {
  const summary = document.getElementById("summary");
  const typeCounts = countPurposeTypes(state.trace.lines);
  const graph = buildRelationships(state.trace);
  const nodeCounts = countBy(graph.nodes, "kind");
  const edgeCounts = countBy(graph.edges, "kind");

  summary.innerHTML = `
    <div><strong>File:</strong> ${escapeHtml(state.trace.file)}</div>
    <div><strong>Lines:</strong> ${state.trace.line_count}</div>
    <div><strong>DATA:</strong> ${typeCounts.DATA || 0}</div>
    <div><strong>BEHAVIOR:</strong> ${typeCounts.BEHAVIOR || 0}</div>
    <div><strong>FLOW:</strong> ${typeCounts.FLOW || 0}</div>
    <div><strong>CONTEXT:</strong> ${typeCounts.CONTEXT || 0}</div>
    <div><strong>ANNOTATION:</strong> ${typeCounts.ANNOTATION || 0}</div>

    <div><strong>Graph Nodes:</strong> ${graph.nodes.length}</div>
    <div><strong>Graph Edges:</strong> ${graph.edges.length}</div>

    <div><strong>Line Nodes:</strong> ${nodeCounts.line || 0}</div>
    <div><strong>Scope Nodes:</strong> ${nodeCounts.scope || 0}</div>
    <div><strong>Symbol Nodes:</strong> ${nodeCounts.symbol || 0}</div>
    <div><strong>Call Nodes:</strong> ${nodeCounts.call || 0}</div>

    <div><strong>Contains:</strong> ${edgeCounts.contains || 0}</div>
    <div><strong>Defines:</strong> ${edgeCounts.defines || 0}</div>
    <div><strong>Uses:</strong> ${edgeCounts.uses || 0}</div>
    <div><strong>Calls:</strong> ${edgeCounts.calls || 0}</div>
    <div><strong>Controls:</strong> ${edgeCounts.controls || 0}</div>
  `;
}

function renderRelationshipGraph() {
  const container = document.getElementById("relationshipGraph");
  const graph = buildRelationships(state.trace);

  const visibleLines = state.trace.lines.filter((line) => {
    return matchesSearch(line) && matchesType(line);
  });

  const visibleLineIds = new Set(visibleLines.map((line) => line.line_id));

  const visibleEdges = graph.edges.filter((edge) => {
    return visibleLineIds.has(edge.from) || visibleLineIds.has(edge.to);
  });

  const byLine = new Map();

  for (const line of visibleLines) {
    byLine.set(line.line_id, {
      line,
      defines: [],
      uses: [],
      calls: [],
      controls: []
    });
  }

  for (const edge of visibleEdges) {
    if (!byLine.has(edge.from)) {
      continue;
    }

    const bucket = byLine.get(edge.from);

    if (edge.kind === "defines") {
      bucket.defines.push(edge.to);
    }

    if (edge.kind === "uses") {
      bucket.uses.push(edge.to);
    }

    if (edge.kind === "calls") {
      bucket.calls.push(edge.to);
    }

    if (edge.kind === "controls") {
      bucket.controls.push(edge.to);
    }
  }

  container.innerHTML = `
    <details class="graph-panel" open>
      <summary>
        <span class="scope-title">Deterministic Relationship Graph</span>
        <span class="scope-count">${visibleLines.length} visible lines</span>
      </summary>

      <div class="det-graph">
        ${Array.from(byLine.values()).map(renderRelationshipRow).join("")}
      </div>
    </details>
  `;
}

function renderRelationshipRow(item) {
  const line = item.line;
  const primaryPurpose = line.purposes[0];
  const type = primaryPurpose ? primaryPurpose.type : "UNKNOWN";
  const notes = primaryPurpose ? primaryPurpose.notes : "No parsed purpose";

  return `
    <div class="det-row">
      <div class="det-source">
        <div class="det-line">${escapeHtml(line.line_id)}</div>
        <div class="det-type">${escapeHtml(type)}</div>
        <div class="det-notes">${escapeHtml(notes)}</div>
        <pre class="det-code">${escapeHtml(line.code)}</pre>
      </div>

      <div class="det-columns">
        ${renderRelationshipColumn("defines", item.defines)}
        ${renderRelationshipColumn("uses", item.uses)}
        ${renderRelationshipColumn("calls", item.calls)}
      </div>
    </div>
  `;
}

function renderRelationshipColumn(title, items) {
  return `
    <div class="det-column">
      <div class="det-column-title">${escapeHtml(title)}</div>
      ${
        items.length
          ? items.map((item) => `<code>${escapeHtml(stripGraphPrefix(item))}</code>`).join("")
          : `<span class="empty">-</span>`
      }
    </div>
  `;
}

function stripGraphPrefix(value) {
  return String(value)
    .replace(/^symbol:/, "")
    .replace(/^call:/, "");
}

function renderGroupedRows() {
  const container = document.getElementById("traceRows");

  const visibleLines = state.trace.lines.filter((line) => {
    return matchesSearch(line) && matchesType(line);
  });

  const groups = groupByScope(visibleLines);

  container.innerHTML = groups.map(renderScopeGroup).join("");
}

function groupByScope(lines) {
  const map = new Map();

  for (const line of lines) {
    if (!map.has(line.scope)) {
      map.set(line.scope, []);
    }

    map.get(line.scope).push(line);
  }

  return Array.from(map.entries()).map(([scope, lines]) => ({
    scope,
    lines
  }));
}

function renderScopeGroup(group) {
  const typeCounts = countPurposeTypes(group.lines);

  return `
    <section class="scope-group">
      <details open>
        <summary>
          <span class="scope-title">${escapeHtml(group.scope)}</span>
          <span class="scope-count">${group.lines.length} lines</span>
          <span class="scope-types">
            DATA ${typeCounts.DATA || 0} /
            BEHAVIOR ${typeCounts.BEHAVIOR || 0} /
            FLOW ${typeCounts.FLOW || 0}
          </span>
        </summary>

        <div class="scope-lines">
          ${group.lines.map(renderLine).join("")}
        </div>
      </details>
    </section>
  `;
}

function renderLine(line) {
  const purposes = line.purposes.length
    ? line.purposes.map(renderPurpose).join("")
    : `<div class="purpose warning">No parsed PURPOSE lines.</div>`;

  const primaryPurpose = line.purposes[0];

  const summaryText = primaryPurpose
    ? `${primaryPurpose.type} — ${primaryPurpose.notes}`
    : "No parsed purpose";

  return `
    <details class="trace-row">
      <summary class="line-summary">
        <span class="line-id">${escapeHtml(line.line_id)}</span>
        <span class="summary-text">${escapeHtml(summaryText)}</span>
      </summary>

      <div class="line-detail">
        <div class="block">
          <strong>Block:</strong> ${escapeHtml(line.block)}
        </div>

        <pre class="code">${escapeHtml(line.code)}</pre>

        ${purposes}
      </div>
    </details>
  `;
}

function renderPurpose(purpose) {
  return `
    <div class="purpose ${escapeHtml(purpose.type.toLowerCase())}">
      <div class="purpose-top">
        <span>${escapeHtml(purpose.rank)}</span>
        <span>${escapeHtml(purpose.type)}</span>
      </div>

      <div><strong>Defines:</strong> ${formatList(purpose.defines)}</div>
      <div><strong>Uses:</strong> ${formatList(purpose.uses)}</div>
      <div><strong>Calls:</strong> ${formatList(purpose.calls)}</div>
      <div><strong>Controls:</strong> ${formatList(purpose.controls)}</div>
      <div><strong>Notes:</strong> ${escapeHtml(purpose.notes)}</div>
    </div>
  `;
}

function matchesSearch(line) {
  if (!state.searchText) {
    return true;
  }

  const blob = [
    line.line_id,
    line.scope,
    line.block,
    line.code,
    ...line.purposes.flatMap((purpose) => [
      purpose.rank,
      purpose.type,
      purpose.notes,
      ...purpose.defines,
      ...purpose.uses,
      ...purpose.calls,
      ...purpose.controls
    ])
  ]
    .join(" ")
    .toLowerCase();

  return blob.includes(state.searchText);
}

function matchesType(line) {
  if (!state.typeFilter) {
    return true;
  }

  return line.purposes.some((purpose) => purpose.type === state.typeFilter);
}

function countPurposeTypes(lines) {
  const counts = {};

  for (const line of lines) {
    for (const purpose of line.purposes) {
      counts[purpose.type] = (counts[purpose.type] || 0) + 1;
    }
  }

  return counts;
}

function formatList(items) {
  if (!items || items.length === 0) {
    return `<span class="empty">-</span>`;
  }

  return items.map((item) => `<code>${escapeHtml(item)}</code>`).join(" ");
}

function countBy(items, key) {
  const counts = {};

  for (const item of items) {
    const value = item[key];
    counts[value] = (counts[value] || 0) + 1;
  }

  return counts;
}

function renderGraphInspector() {
  const container = document.getElementById("graphInspector");
  const graph = buildRelationships(state.trace);

  const edgesByKind = groupItemsBy(graph.edges, "kind");
  const nodesByKind = groupItemsBy(graph.nodes, "kind");

  container.innerHTML = `
    <details class="graph-panel">
      <summary>
        <span class="scope-title">Semantic Graph Inspector</span>
        <span class="scope-count">${graph.nodes.length} nodes</span>
        <span class="scope-count">${graph.edges.length} edges</span>
      </summary>

      <div class="graph-grid">

        <div class="graph-card">
          <h3>Nodes by kind</h3>
          ${renderGroupedCountList(nodesByKind)}
        </div>

        <div class="graph-card">
          <h3>Edges by kind</h3>
          ${renderGroupedCountList(edgesByKind)}
        </div>

        <div class="graph-card wide">
          <h3>Top relationship previews</h3>
          ${renderEdgePreview(graph.edges)}
        </div>

        <div class="graph-card wide">
          <h3>Symbol / call nodes</h3>
          ${renderSymbolPreview(graph.nodes)}
        </div>

      </div>
    </details>
  `;
}

function renderGroupedCountList(grouped) {
  return Object.entries(grouped)
    .map(([kind, items]) => {
      return `
        <div class="graph-count-row">
          <span>${escapeHtml(kind)}</span>
          <strong>${items.length}</strong>
        </div>
      `;
    })
    .join("");
}

function renderEdgePreview(edges) {
  return edges
    .slice(0, 40)
    .map((edge) => {
      return `
        <div class="edge-row">
          <code>${escapeHtml(edge.from)}</code>
          <span class="edge-kind">${escapeHtml(edge.kind)}</span>
          <code>${escapeHtml(edge.to)}</code>
        </div>
      `;
    })
    .join("");
}

function renderSymbolPreview(nodes) {
  return nodes
    .filter((node) => node.kind === "symbol" || node.kind === "call")
    .slice(0, 60)
    .map((node) => {
      return `
        <div class="symbol-row">
          <span class="node-kind">${escapeHtml(node.kind)}</span>
          <code>${escapeHtml(node.label)}</code>
        </div>
      `;
    })
    .join("");
}

function groupItemsBy(items, key) {
  const groups = {};

  for (const item of items) {
    const value = item[key];

    if (!groups[value]) {
      groups[value] = [];
    }

    groups[value].push(item);
  }

  return groups;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

main().catch((error) => {
  document.body.innerHTML = `
    <main>
      <h1>TRACE Viewer Error</h1>
      <pre>${escapeHtml(error.message)}</pre>
      <p>Open this with a local server, not by double-clicking index.html.</p>
    </main>
  `;
});