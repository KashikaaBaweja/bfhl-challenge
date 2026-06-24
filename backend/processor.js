const VALID_EDGE = /^([A-Z])->([A-Z])$/;

function isValidEdge(entry) {
  const trimmed = entry.trim();
  if (trimmed === "") return false;
  const match = trimmed.match(VALID_EDGE);
  if (!match) return false;
  if (match[1] === match[2]) return false;
  return true;
}

function parseEdge(entry) {
  const trimmed = entry.trim();
  const match = trimmed.match(VALID_EDGE);
  return { parent: match[1], child: match[2], canonical: trimmed };
}

function findComponents(nodes, edges) {
  const parent = {};
  for (const node of nodes) parent[node] = node;

  function find(x) {
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  }

  function union(a, b) {
    parent[find(a)] = find(b);
  }

  for (const { parent: p, child: c } of edges) {
    union(p, c);
  }

  const groups = new Map();
  for (const node of nodes) {
    const root = find(node);
    if (!groups.has(root)) groups.set(root, new Set());
    groups.get(root).add(node);
  }

  return [...groups.values()].map((set) => [...set]);
}

function hasCycle(nodes, edges) {
  const adj = {};
  for (const node of nodes) adj[node] = [];
  for (const { parent, child } of edges) {
    adj[parent].push(child);
  }

  const state = {};
  for (const node of nodes) state[node] = 0;

  function dfs(node) {
    state[node] = 1;
    for (const next of adj[node]) {
      if (state[next] === 1) return true;
      if (state[next] === 0 && dfs(next)) return true;
    }
    state[node] = 2;
    return false;
  }

  for (const node of nodes) {
    if (state[node] === 0 && dfs(node)) return true;
  }
  return false;
}

function buildSubtree(node, childrenOf) {
  const children = (childrenOf[node] || []).slice().sort();
  if (children.length === 0) return {};

  const childObj = {};
  for (const child of children) {
    childObj[child] = buildSubtree(child, childrenOf);
  }
  return childObj;
}

function buildTree(root, childrenOf) {
  return { [root]: buildSubtree(root, childrenOf) };
}

function calculateDepth(root, childrenOf) {
  function depth(node) {
    const children = childrenOf[node] || [];
    if (children.length === 0) return 1;
    return 1 + Math.max(...children.map((child) => depth(child)));
  }
  return depth(root);
}

function processData(data) {
  const invalid_entries = [];
  const duplicate_edges = [];
  const seenEdges = new Set();
  const validEdges = [];

  for (const entry of data) {
    if (typeof entry !== "string") {
      invalid_entries.push(String(entry));
      continue;
    }

    if (!isValidEdge(entry)) {
      invalid_entries.push(entry);
      continue;
    }

    const { canonical } = parseEdge(entry);
    if (seenEdges.has(canonical)) {
      if (!duplicate_edges.includes(canonical)) {
        duplicate_edges.push(canonical);
      }
      continue;
    }

    seenEdges.add(canonical);
    validEdges.push(parseEdge(entry));
  }

  const parentOf = {};
  const childrenOf = {};
  const allNodes = new Set();
  const componentOrder = [];
  const componentSeen = new Set();

  for (const edge of validEdges) {
    const { parent, child } = edge;
    allNodes.add(parent);
    allNodes.add(child);

    const compKey = parent < child ? `${parent}-${child}` : `${child}-${parent}`;
    if (!componentSeen.has(compKey)) {
      componentSeen.add(compKey);
      componentOrder.push(edge);
    }

    if (parentOf[child] !== undefined) continue;

    parentOf[child] = parent;
    if (!childrenOf[parent]) childrenOf[parent] = [];
    childrenOf[parent].push(child);
  }

  const finalEdges = Object.entries(parentOf).map(([child, parent]) => ({
    parent,
    child,
  }));

  const components = findComponents(allNodes, finalEdges);
  const componentFirstEdge = new Map();

  for (const edge of validEdges) {
    const { parent, child } = edge;
    for (const component of components) {
      const compSet = new Set(component);
      if (compSet.has(parent) && compSet.has(child)) {
        const key = component.sort().join(",");
        if (!componentFirstEdge.has(key)) {
          componentFirstEdge.set(key, edge);
        }
      }
    }
  }

  components.sort((a, b) => {
    const keyA = a.slice().sort().join(",");
    const keyB = b.slice().sort().join(",");
    const edgeA = componentFirstEdge.get(keyA);
    const edgeB = componentFirstEdge.get(keyB);
    const indexA = validEdges.indexOf(edgeA);
    const indexB = validEdges.indexOf(edgeB);
    return indexA - indexB;
  });

  const hierarchies = [];
  let total_trees = 0;
  let total_cycles = 0;
  let largest_tree_root = null;
  let largest_depth = -1;

  for (const component of components) {
    const compSet = new Set(component);
    const compEdges = finalEdges.filter(
      (e) => compSet.has(e.parent) && compSet.has(e.child)
    );

    const childNodes = new Set(compEdges.map((e) => e.child));
    const roots = component.filter((node) => !childNodes.has(node));

    let root;
    if (roots.length === 0) {
      root = component.slice().sort()[0];
    } else {
      root = roots.slice().sort()[0];
    }

    const cyclic = hasCycle(component, compEdges);

    if (cyclic) {
      total_cycles += 1;
      hierarchies.push({
        root,
        tree: {},
        has_cycle: true,
      });
    } else {
      total_trees += 1;
      const depth = calculateDepth(root, childrenOf);
      hierarchies.push({
        root,
        tree: buildTree(root, childrenOf),
        depth,
      });

      if (
        depth > largest_depth ||
        (depth === largest_depth &&
          (largest_tree_root === null || root < largest_tree_root))
      ) {
        largest_depth = depth;
        largest_tree_root = root;
      }
    }
  }

  return {
    hierarchies,
    invalid_entries,
    duplicate_edges,
    summary: {
      total_trees,
      total_cycles,
      largest_tree_root: largest_tree_root ?? "",
    },
  };
}

module.exports = { processData };
