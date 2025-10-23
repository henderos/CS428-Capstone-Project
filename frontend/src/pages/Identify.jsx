import React from 'react'
import { Link } from 'react-router-dom'

function Identify() {
  return (
    <div className="function-page">
      <header>
        <h1>Identify Function</h1>
        <Link to="/" className="btn-secondary">Back to Home</Link>
      </header>

      <main>
        <section className="description">
          <p>
            The Identify function focuses on understanding organizational context, resources, and cybersecurity risks.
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

export default Identify
