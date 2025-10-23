import React from 'react'
import { Link } from 'react-router-dom'

function Recover() {
  return (
    <div className="function-page">
      <header>
        <h1>Recover Function</h1>
        <Link to="/" className="btn-secondary">Back to Home</Link>
      </header>

      <main>
        <section className="description">
          <p>
            The Recover function supports timely restoration of normal operations to reduce the impact of cybersecurity incidents.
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

export default Recover
