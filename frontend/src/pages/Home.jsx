import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import MaturityLevelSelector from '../components/MaturityLevelSelector';
import Header from '../components/Header';

function Home() {
  const [globalTargetLevel, setGlobalTargetLevel] = useState(0);
  
  // Load global target level from session storage on mount
  useEffect(() => {
    const saved = sessionStorage.getItem('global_target_level');
    if (saved !== null) {
      const level = parseInt(saved, 10);
      if (!isNaN(level) && level >= 0 && level <= 5) {
        setGlobalTargetLevel(level);
      }
    }
  }, []);

  // Handle global target level change
  const handleGlobalTargetChange = (level) => {
    const newLevel = parseInt(level, 10);
    if (!isNaN(newLevel) && newLevel >= 0 && newLevel <= 5) {
      setGlobalTargetLevel(newLevel);
      sessionStorage.setItem('global_target_level', newLevel);
      
      // Clear all function-level targets to ensure global target takes effect
      ['govern', 'identify', 'protect', 'detect', 'respond', 'recover'].forEach(func => {
        sessionStorage.removeItem(`${func}_target_level`);
      });
      
      // Clear all subcategory targets
      Object.keys(sessionStorage).forEach(key => {
        if (key.endsWith('_target')) {
          sessionStorage.removeItem(key);
        }
      });
    }
  };

  const maturityLevels = [
    { value: 0, label: '0 - Not Implemented' },
    { value: 1, label: '1 - Initial' },
    { value: 2, label: '2 - Developing' },
    { value: 3, label: '3 - Defined' },
    { value: 4, label: '4 - Managed' },
    { value: 5, label: '5 - Optimized' }
  ];

  const getMaturityDescription = (level) => {
    const descriptions = {
      0: 'No cybersecurity practices are implemented.',
      1: 'Practices are ad-hoc and reactive.',
      2: 'Practices are documented but not consistently applied.',
      3: 'Practices are documented and consistently applied across the organization.',
      4: 'Practices are measured and reviewed for effectiveness.',
      5: 'Practices are continuously improved based on metrics and feedback.'
    };
    return descriptions[level] || '';
  };

  return (
    <div className="home-page">
      <Header />

      <main>
        <section className="intro">
          <h2>Welcome</h2>
          <p className="welcome-text">
            This tool helps you assess your organization's cybersecurity maturity across all NIST CSF 2.0 functions.
            Start by selecting a target maturity level below, then explore each function to complete your assessment.
          </p>
          
          <div className="target-selector-container">
            <div className="target-selector-header">
              <h3>Default Target Maturity Level</h3>
              <div className="level-selector">
                <MaturityLevelSelector
                  id="global_target"
                  showCurrent={false}
                  targetLevel={globalTargetLevel}
                  onTargetChange={handleGlobalTargetChange}
                  className="global-level-selector"
                />
              </div>
            </div>
            {globalTargetLevel > 0 && (
              <div className="maturity-description">
                <p><strong>{maturityLevels[globalTargetLevel].label}:</strong> {getMaturityDescription(globalTargetLevel)}</p>
              </div>
            )}
          </div>
        </section>

        <section className="functions">
          <h2>NIST CSF 2.0 Functions</h2>
          <p>Select a function to begin your assessment. The global target level is applied by default but can be overridden on each function page.</p>
          
          <div className="function-grid">
            <Link to="/govern" className="function-card">
              <h4>Govern</h4>
              <p>Organizational cybersecurity risk management strategy</p>
              <div className="function-footer">
                <span className="function-link">Begin Assessment</span>
                {globalTargetLevel > 0 && (
                  <span className="target-badge">Global Target: {globalTargetLevel}</span>
                )}
              </div>
            </Link>

            <Link to="/identify" className="function-card">
              <h4>Identify</h4>
              <p>Develop organizational understanding to manage cybersecurity risk</p>
              <div className="function-footer">
                <span className="function-link">Begin Assessment</span>
                {globalTargetLevel > 0 && (
                  <span className="target-badge">Global Target: {globalTargetLevel}</span>
                )}
              </div>
            </Link>

            <Link to="/protect" className="function-card">
              <h4>Protect</h4>
              <p>Develop and implement appropriate safeguards</p>
              <div className="function-footer">
                <span className="function-link">Begin Assessment</span>
                {globalTargetLevel > 0 && (
                  <span className="target-badge">Global Target: {globalTargetLevel}</span>
                )}
              </div>
            </Link>

            <Link to="/detect" className="function-card">
              <h4>Detect</h4>
              <p>Develop and implement appropriate activities to identify cybersecurity events</p>
              <div className="function-footer">
                <span className="function-link">Begin Assessment</span>
                {globalTargetLevel > 0 && (
                  <span className="target-badge">Global Target: {globalTargetLevel}</span>
                )}
              </div>
            </Link>

            <Link to="/respond" className="function-card">
              <h4>Respond</h4>
              <p>Develop and implement appropriate activities to take action</p>
              <div className="function-footer">
                <span className="function-link">Begin Assessment</span>
                {globalTargetLevel > 0 && (
                  <span className="target-badge">Global Target: {globalTargetLevel}</span>
                )}
              </div>
            </Link>

            <Link to="/recover" className="function-card">
              <h4>Recover</h4>
              <p>Develop and implement appropriate activities to maintain resilience</p>
              <div className="function-footer">
                <span className="function-link">Begin Assessment</span>
                {globalTargetLevel > 0 && (
                  <span className="target-badge">Global Target: {globalTargetLevel}</span>
                )}
              </div>
            </Link>
          </div>
        </section>

        <section className="navigation">
          <Link to="/overall" className="btn-primary">View Overall Assessment</Link>
        </section>
      </main>
    </div>
  );
}

export default Home;
