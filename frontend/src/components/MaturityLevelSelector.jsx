import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';

const defaultLevels = [
  { value: 0, label: '0 - Not Implemented' },
  { value: 1, label: '1 - Initial' },
  { value: 2, label: '2 - Developing' },
  { value: 3, label: '3 - Defined' },
  { value: 4, label: '4 - Managed' },
  { value: 5, label: '5 - Optimized' }
];

const MaturityLevelSelector = ({ 
  id,
  showCurrent = true,
  showTarget = true,
  onCurrentChange,
  onTargetChange,
  currentLevel: propCurrentLevel = 0,
  targetLevel: propTargetLevel = 0,
  levels = defaultLevels
}) => {
  const [currentLevel, setCurrentLevel] = useState(0);
  const [targetLevel, setTargetLevel] = useState(0);

  // Initialize from props or session storage
  useEffect(() => {
    if (propCurrentLevel !== undefined) {
      setCurrentLevel(propCurrentLevel);
    } else if (id) {
      const saved = sessionStorage.getItem(`current_${id}`);
      if (saved !== null) setCurrentLevel(parseInt(saved, 10));
    }
  }, [id, propCurrentLevel]);

  // Initialize from props, session storage, or global target
  useEffect(() => {
    if (propTargetLevel !== undefined) {
      setTargetLevel(propTargetLevel);
    } else if (id) {
      // First check for a saved target for this specific selector
      const saved = sessionStorage.getItem(`target_${id}`);
      if (saved !== null) {
        setTargetLevel(parseInt(saved, 10));
      } else if (showTarget) {
        // If no saved target, check for global target
        const globalTarget = sessionStorage.getItem('global_target_level');
        if (globalTarget !== null) {
          const globalLevel = parseInt(globalTarget, 10);
          if (!isNaN(globalLevel) && globalLevel > 0) {
            setTargetLevel(globalLevel);
            // Save this as the target for this specific selector
            sessionStorage.setItem(`target_${id}`, globalLevel);
          }
        }
      }
    }
  }, [id, propTargetLevel, showTarget]);

  // Save to session storage when values change
  useEffect(() => {
    if (id && propCurrentLevel === undefined) {
      sessionStorage.setItem(`current_${id}`, currentLevel);
    }
  }, [id, currentLevel, propCurrentLevel]);

  useEffect(() => {
    if (id && propTargetLevel === undefined) {
      sessionStorage.setItem(`target_${id}`, targetLevel);
    }
  }, [id, targetLevel, propTargetLevel]);

  // Handle changes
  const handleCurrentChange = (value) => {
    const newValue = parseInt(value, 10);
    setCurrentLevel(newValue);
    if (onCurrentChange) onCurrentChange(newValue);
  };

  const handleTargetChange = (value) => {
    const newValue = parseInt(value, 10);
    setTargetLevel(newValue);
    if (onTargetChange) onTargetChange(newValue);
  };

  return (
    <div className="maturity-selector">
      {showCurrent && (
        <select 
          value={currentLevel}
          onChange={(e) => handleCurrentChange(e.target.value)}
          aria-label="Select current maturity level"
          className="level-select"
        >
          {levels.map(level => (
            <option key={`current-${level.value}`} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
      )}
      
      {showTarget && (
        <select 
          value={targetLevel}
          onChange={(e) => handleTargetChange(e.target.value)}
          aria-label="Select target maturity level"
          className="level-select"
        >
          <option value={0}>Not Set</option>
          {levels.slice(1).map(level => (
            <option key={`target-${level.value}`} value={level.value}>
              {level.label}
            </option>
          ))}
        </select>
      )}
    </div>
  );
};

MaturityLevelSelector.propTypes = {
  id: PropTypes.string,
  showCurrent: PropTypes.bool,
  showTarget: PropTypes.bool,
  onCurrentChange: PropTypes.func,
  onTargetChange: PropTypes.func,
  currentLevel: PropTypes.number,
  targetLevel: PropTypes.number,
  levels: PropTypes.arrayOf(
    PropTypes.shape({
      value: PropTypes.number.isRequired,
      label: PropTypes.string.isRequired
    })
  )
};

export default MaturityLevelSelector;
