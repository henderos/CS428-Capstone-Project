import React, { useState, useEffect } from 'react';
import { IDENTIFY_SUBCATEGORIES } from '../data/subcategories';
import AssessmentTable from '../components/AssessmentTable';
import MaturityLevelSelector from '../components/MaturityLevelSelector';
import Header from '../components/Header';

function Identify() {
  const [pageTargetLevel, setPageTargetLevel] = useState(0);
  const [globalTargetLevel, setGlobalTargetLevel] = useState(0);
  
  // Load global target level on mount
  useEffect(() => {
    const savedGlobal = sessionStorage.getItem('global_target_level');
    if (savedGlobal !== null) {
      const level = parseInt(savedGlobal, 10);
      if (!isNaN(level) && level >= 0 && level <= 5) {
        setGlobalTargetLevel(level);
      }
    }
  }, []);
  
  // Load or initialize page target level
  useEffect(() => {
    const saved = sessionStorage.getItem('identify_target_level');
    if (saved !== null) {
      setPageTargetLevel(parseInt(saved, 10));
    } else if (globalTargetLevel > 0) {
      // If no page-specific target is set, use global target
      setPageTargetLevel(globalTargetLevel);
      sessionStorage.setItem('identify_target_level', globalTargetLevel);
    }
  }, [globalTargetLevel]);

  // Handle page-level target change
  const handlePageTargetChange = (level) => {
    const newLevel = parseInt(level, 10);
    if (!isNaN(newLevel) && newLevel >= 0 && newLevel <= 5) {
      setPageTargetLevel(newLevel);
      sessionStorage.setItem('identify_target_level', newLevel);
      
      // Clear any subcategory targets to ensure the new page-level target takes effect
      IDENTIFY_SUBCATEGORIES.forEach(subcat => {
        sessionStorage.removeItem(`target_${subcat.id}`);
      });
    }
  };

  // Handle reset to global target
  const resetToGlobal = () => {
    if (globalTargetLevel > 0) {
      setPageTargetLevel(globalTargetLevel);
      sessionStorage.setItem('identify_target_level', globalTargetLevel);
      
      // Clear any subcategory targets
      IDENTIFY_SUBCATEGORIES.forEach(subcat => {
        sessionStorage.removeItem(`target_${subcat.id}`);
      });
    }
  };

  return (
    <div className="function-page">
      <Header />

      <main>
        <section className="function-target">
          <div className="target-selector">
            <h2>Function-Level Target Maturity</h2>
            <p>
              Set a target level for all subcategories in the Identify function.
              This will override the global target but can be overridden for individual subcategories.
            </p>
            <div className="level-selector">
              <MaturityLevelSelector
                id="identify_function_target"
                showCurrent={false}
                targetLevel={pageTargetLevel}
                onTargetChange={handlePageTargetChange}
              />
              {globalTargetLevel > 0 && (
                <button 
                  onClick={resetToGlobal}
                  className="btn-link"
                  title="Reset to use the global target level"
                >
                  Reset to Global Target ({globalTargetLevel})
                </button>
              )}
            </div>
          </div>
        </section>

        <AssessmentTable 
          subcategories={IDENTIFY_SUBCATEGORIES}
          pageTargetLevel={pageTargetLevel}
          onPageTargetChange={handlePageTargetChange}
          functionName="Identify"
        />
      </main>
    </div>
  );
}

export default Identify;
