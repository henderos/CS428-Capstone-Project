import React from 'react'
import { Link } from 'react-router-dom'

function Detect() {
  return (
    <div className="function-page">
      <header>
        <h1>Detect Function</h1>
        <Link to="/" className="btn-secondary">Back to Home</Link>
      </header>

      <main>
        <section className="description">
          <p>
            The Detect function enables timely discovery and analysis of anomalies, indicators of compromise, and cybersecurity events.
          </p>
        </section>

        <section className="assessment">
          <h2>Assessment Questionnaire</h2>
          <p>Categories and subcategories will be loaded here for assessment.</p>
        </section>
      </main>
    </div>
  )
}

export default Detect
