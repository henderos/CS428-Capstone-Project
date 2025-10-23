import React from 'react'
import { Link } from 'react-router-dom'

function Protect() {
  return (
    <div className="function-page">
      <header>
        <h1>Protect Function</h1>
        <Link to="/" className="btn-secondary">Back to Home</Link>
      </header>

      <main>
        <section className="description">
          <p>
            The Protect function covers safeguards to ensure delivery of critical services and manage cybersecurity risks.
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

export default Protect
