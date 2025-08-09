import React, { useEffect, useState } from 'react';
import { FiCheckSquare, FiSquare } from 'react-icons/fi';
import { filterTree, getAllDescendantIds, getAllAncestorIds, findNodeById } from '../utils/treeUtils';

export default function CheckboxTree({
  data,
  searchTerm,
  onSelectionChange,
  externalCheckedState,
  onCheckboxChange
}) {
  const [checked, setChecked] = useState(externalCheckedState || {});

  // sync with parent/external state
  useEffect(() => setChecked(externalCheckedState || {}), [externalCheckedState]);

  // collect selected labels whenever checked state changes
  useEffect(() => {
    const selectedLabels = [];
    const collect = nodes => {
      nodes.forEach(n => {
        if (checked[n.id]) selectedLabels.push(n.label);
        if (n.children) collect(n.children);
      });
    };
    collect(data);
    if (onSelectionChange) onSelectionChange(selectedLabels);
  }, [checked, data, onSelectionChange]);

  const handleCheck = node => {
    setChecked(prev => {
      const newChecked = { ...prev };
      const descendants = getAllDescendantIds(node);
      const currentlyAllChecked = descendants.every(id => newChecked[id]);
      // toggle all descendants
      descendants.forEach(id => (newChecked[id] = !currentlyAllChecked));

      // update ancestors' checked state
      (getAllAncestorIds(node.id, data) || [])
        .reverse()
        .forEach(aid => {
          const parent = findNodeById(aid, data);
          if (parent?.children) {
            newChecked[aid] = parent.children.every(c => newChecked[c.id]);
          }
        });

      if (onCheckboxChange) onCheckboxChange(newChecked);
      return newChecked;
    });
  };

  const renderTree = (nodes, depth = 0) =>
    nodes.map(node => (
      <div key={node.id} className="checkbox-item" style={{ marginLeft: depth * 18 }}>
        <span
          className={`checkbox-custom ${checked[node.id] ? 'checked' : ''}`}
          onClick={() => handleCheck(node)}
        >
          {checked[node.id] ? <FiCheckSquare /> : <FiSquare />}
        </span>

        <span className="checkbox-label" onClick={() => handleCheck(node)}>
          {node.label}
        </span>

        {node.children?.length > 0 && (
          <div className="checkbox-tree">
            {renderTree(node.children, depth + 1)}
          </div>
        )}
      </div>
    ));

  const filtered = filterTree(data, searchTerm);

  return (
    <div className="checkbox-tree">
      {filtered.length > 0 ? renderTree(filtered) : <div className="no-results">No results found.</div>}
    </div>
  );
}
