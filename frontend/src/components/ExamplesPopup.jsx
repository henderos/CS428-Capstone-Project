import React, { useState } from 'react';
import PropTypes from 'prop-types';
import '../styles/ExamplesPopup.css';

const ExamplesPopup = ({ examples, subcategoryName }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!examples || examples.length === 0) {
    return null;
  }

  return (
    <div className="examples-container">
      <button 
        className="examples-button"
        onClick={() => setIsOpen(true)}
        aria-label="View examples"
        title="View examples"
      >
        <span className="icon">ℹ️</span>
      </button>
      
      {isOpen && (
        <div className="examples-modal">
          <div className="examples-modal-content">
            <div className="examples-modal-header">
              <h3>Examples for {subcategoryName}</h3>
              <button 
                className="close-button"
                onClick={() => setIsOpen(false)}
                aria-label="Close"
              >
                &times;
              </button>
            </div>
            <div className="examples-list">
              {examples.map((example, index) => (
                <div key={index} className="example-item">
                  <h4>{example.title}</h4>
                  <p>{example.description}</p>
                  {example.details && (
                    <div className="example-details">
                      {example.details}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

ExamplesPopup.propTypes = {
  examples: PropTypes.arrayOf(
    PropTypes.shape({
      title: PropTypes.string.isRequired,
      description: PropTypes.string.isRequired,
      details: PropTypes.node
    })
  ),
  subcategoryName: PropTypes.string.isRequired
};

export default ExamplesPopup;
