import React, { useState, useEffect } from 'react';
import LearningTools from './sections/LearningTools';
import ProductivityTools from './sections/ProductivityTools';
import StorageSection from './sections/StorageSection';

const Popup = () => {
  const [expandedSection, setExpandedSection] = useState(null);
  const [toggles, setToggles] = useState({});

  useEffect(() => {
    // Load toggles from storage
    chrome.storage.sync.get(['toggles'], (result) => {
      if (result.toggles) {
        setToggles(result.toggles);
      }
    });

    // Listen for storage changes
    const handleStorageChange = (changes, namespace) => {
      if (namespace === 'sync' && changes.toggles) {
        if (changes.toggles.newValue) {
          setToggles(changes.toggles.newValue);
        }
      }
    };

    chrome.storage.onChanged.addListener(handleStorageChange);

    // Cleanup listener on unmount
    return () => {
      chrome.storage.onChanged.removeListener(handleStorageChange);
    };
  }, []);

  const handleToggle = (key, value) => {
    const newToggles = { ...toggles, [key]: value };
    setToggles(newToggles);
    chrome.storage.sync.set({ toggles: newToggles });
    
    // Notify background script
    chrome.runtime.sendMessage({
      type: 'TOGGLE_CHANGED',
      key,
      value
    });
  };

  const toggleSection = (section) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <div className="bg-black min-h-full text-gray-100">
      <div className="bg-gradient-to-r from-orange-500 to-orange-600 border-b border-orange-700 p-4">
        <h1 className="text-lg font-semibold text-white">Tasko</h1>
        <p className="text-xs text-orange-100 mt-1">Control Center</p>
      </div>

      <div className="p-3 space-y-2">
        <LearningTools
          expanded={expandedSection === 'learning'}
          onToggle={() => toggleSection('learning')}
          toggles={toggles}
          onToggleChange={handleToggle}
        />

        <ProductivityTools
          expanded={expandedSection === 'productivity'}
          onToggle={() => toggleSection('productivity')}
          toggles={toggles}
          onToggleChange={handleToggle}
        />

        <StorageSection
          expanded={expandedSection === 'storage'}
          onToggle={() => toggleSection('storage')}
        />
      </div>
    </div>
  );
};

export default Popup;
