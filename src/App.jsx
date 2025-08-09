import React, { useState } from 'react';
import CheckboxTree from './components/CheckboxTree';
import SearchBar from './components/SearchBar';
import SelectedPills from './components/SelectedPills';
import data from './data';
import { findNode, getAllDescendantIds, getAllAncestorIds } from './utils/treeUtils';
import './App.css';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOptions, setSelectedOptions] = useState([]);
  const [checkedState, setCheckedState] = useState({});

  const handleRemovePill = (labelToRemove) => {
    const nodeToUnselect = findNode(data, 'label', labelToRemove);
    if (!nodeToUnselect) return;

    setCheckedState(prev => {
      const newChecked = { ...prev };

      // Uncheck the node + descendants
      getAllDescendantIds(nodeToUnselect).forEach(id => (newChecked[id] = false));

      // Update ancestors' checked state
      (getAllAncestorIds(nodeToUnselect.id, data) || [])
        .reverse()
        .forEach(ancestorId => {
          const ancestorNode = findNode(data, 'id', ancestorId);
          if (ancestorNode?.children) {
            newChecked[ancestorId] = ancestorNode.children.every(child => newChecked[child.id]);
          }
        });

      return newChecked;
    });
  };

  return (
    <div className="app-root">
      <div className="app-container">
        <h1 className="app-title">Nested Checkbox Tree</h1>
        <SearchBar onSearchChange={setSearchTerm} />
        {selectedOptions.length > 0 && (
          <div className="selected-pills">
            <SelectedPills selectedOptions={selectedOptions} onRemove={handleRemovePill} />
          </div>
        )}
        <CheckboxTree
          data={data}
          searchTerm={searchTerm}
          onSelectionChange={setSelectedOptions}
          externalCheckedState={checkedState}
          onCheckboxChange={setCheckedState}
        />
      </div>
    </div>
  );
};

export default App;
