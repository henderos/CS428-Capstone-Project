import React from 'react';
import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';
import MaturityLevelSelector from './MaturityLevelSelector';
import ExamplesPopup from './ExamplesPopup';

const AssessmentTable = ({ 
  subcategories, 
  pageTargetLevel, 
  onPageTargetChange,
  functionName 
}) => {
  return (
    <div className="function-page">
      <main>
        <section className="description">
          <p>
            {getFunctionDescription(functionName)}
          </p>
        </section>

        <section className="assessment">

          <div className="assessment-table-container">
            <table className="assessment-table">
              <thead>
                <tr>
                  <th>Subcategory</th>
                  <th>Name</th>
                  <th>Definition</th>
                  <th>Current Level</th>
                  <th>Target Level</th>
                  <th>Risk Gap</th>
                  <th>Examples</th>
                </tr>
              </thead>
              <tbody>
                {subcategories.map((subcategory) => (
                  <tr key={subcategory.id}>
                    <td className="subcategory-code" data-label="Subcategory">
                      {subcategory.code}
                    </td>
                    <td className="subcategory-name" data-label="Name">
                      {subcategory.name}
                    </td>
                    <td className="subcategory-definition" data-label="Definition">
                      {subcategory.definition}
                    </td>
                    <td className="current-level" data-label="Current Level">
                      <MaturityLevelSelector
                        id={`${subcategory.id}_current`}
                        showCurrent={true}
                        showTarget={false}
                      />
                    </td>
                    <td className="target-level" data-label="Target Level">
                      <MaturityLevelSelector
                        id={`${subcategory.id}_target`}
                        showCurrent={false}
                        showTarget={true}
                        targetLevel={pageTargetLevel > 0 ? pageTargetLevel : undefined}
                      />
                    </td>
                    <td className="risk-gap" data-label="Risk Gap">
                      <div className="gap-visualization">
                        <span className="gap-value">-</span>
                      </div>
                    </td>
                    <td className="examples-cell" data-label="Examples">
                      <ExamplesPopup 
                        examples={subcategory.examples} 
                        subcategoryName={subcategory.name} 
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
};

// Helper function to get function descriptions
const getFunctionDescription = (functionName) => {
  const descriptions = {
    'Govern': 'The Govern function addresses organizational cybersecurity risk management strategy, expectations, and policy. It establishes context for cybersecurity activities.',
    'Identify': 'The Identify function helps develop an understanding of managing cybersecurity risk to systems, people, assets, data, and capabilities.',
    'Protect': 'The Protect function outlines appropriate safeguards to ensure delivery of critical infrastructure services.',
    'Detect': 'The Detect function defines appropriate activities to identify the occurrence of a cybersecurity event.',
    'Respond': 'The Respond function includes appropriate activities to take action regarding a detected cybersecurity event.',
    'Recover': 'The Recover function identifies appropriate activities to maintain resilience and to restore any capabilities or services that were impaired due to a cybersecurity event.'
  };
  return descriptions[functionName] || 'Description not available.';
};

AssessmentTable.propTypes = {
  subcategories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.string.isRequired,
      code: PropTypes.string.isRequired,
      name: PropTypes.string.isRequired,
      definition: PropTypes.string.isRequired,
      examples: PropTypes.arrayOf(
        PropTypes.shape({
          title: PropTypes.string.isRequired,
          description: PropTypes.string.isRequired,
          details: PropTypes.string
        })
      )
    })
  ).isRequired,
  pageTargetLevel: PropTypes.number.isRequired,
  onPageTargetChange: PropTypes.func.isRequired,
  functionName: PropTypes.string.isRequired
};

export default AssessmentTable;
