function buildRelationships(trace) {
  const nodes = [];
  const edges = [];

  for (const line of trace.lines) {
    nodes.push({
      id: line.line_id,
      kind: "line",
      label: line.line_id
    });

    edges.push({
      from: line.scope,
      to: line.line_id,
      kind: "contains"
    });

    for (const purpose of line.purposes) {
      for (const symbol of purpose.defines) {
        const id = `symbol:${symbol}`;

        nodes.push({
          id,
          kind: "symbol",
          label: symbol
        });

        edges.push({
          from: line.line_id,
          to: id,
          kind: "defines"
        });
      }

      for (const symbol of purpose.uses) {
        const id = `symbol:${symbol}`;

        nodes.push({
          id,
          kind: "symbol",
          label: symbol
        });

        edges.push({
          from: line.line_id,
          to: id,
          kind: "uses"
        });
      }

      for (const call of purpose.calls) {
        const id = `call:${call}`;

        nodes.push({
          id,
          kind: "call",
          label: call
        });

        edges.push({
          from: line.line_id,
          to: id,
          kind: "calls"
        });
      }

      for (const control of purpose.controls) {
        edges.push({
          from: control,
          to: line.line_id,
          kind: "controls"
        });
      }
    }
  }

  return {
    nodes: dedupeNodes(nodes),
    edges: dedupeEdges(edges)
  };
}

function dedupeNodes(nodes) {
  const map = new Map();

  for (const node of nodes) {
    map.set(node.id, node);
  }

  return Array.from(map.values());
}

function dedupeEdges(edges) {
  const map = new Map();

  for (const edge of edges) {
    const key = `${edge.from}|${edge.to}|${edge.kind}`;
    map.set(key, edge);
  }

  return Array.from(map.values());
}