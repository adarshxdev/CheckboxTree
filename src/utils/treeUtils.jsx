// Generic node finder
export const findNode = (nodes, key, value) => {
  for (const node of nodes) {
    if (node[key] === value) return node;
    if (node.children) {
      const found = findNode(node.children, key, value);
      if (found) return found;
    }
  }
  return null;
};

export const findNodeById = (id, nodes) => findNode(nodes, 'id', id);

export const getAllDescendantIds = node =>
  node.children
    ? [node.id, ...node.children.flatMap(getAllDescendantIds)]
    : [node.id];

export const getAllAncestorIds = (id, nodes, ancestors = []) => {
  for (const node of nodes) {
    if (node.id === id) return ancestors;
    if (node.children) {
      const found = getAllAncestorIds(id, node.children, [...ancestors, node.id]);
      if (found) return found;
    }
  }
  return null;
};

export const filterTree = (nodes, search) => {
  if (!search) return nodes;
  const lower = search.toLowerCase();
  return nodes
    .map(node => {
      if (node.label.toLowerCase().includes(lower)) return node;
      if (node.children) {
        const kids = filterTree(node.children, search);
        if (kids.length) return { ...node, children: kids };
      }
      return null;
    })
    .filter(Boolean);
};
