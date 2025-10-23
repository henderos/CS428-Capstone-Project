import React from 'react'
import { Link } from 'react-router-dom'

function Respond() {
  return (
    <div className="function-page">
      <header>
        <h1>Respond Function</h1>
        <Link to="/" className="btn-secondary">Back to Home</Link>
      </header>

      <main>
        <section className="description">
          <p>
            The Respond function ensures appropriate activities to take action regarding detected cybersecurity incidents.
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

export default Respond
