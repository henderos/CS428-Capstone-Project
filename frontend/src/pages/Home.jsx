import React from 'react'
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="home-page">
      <header>
        <h1>NIST CSF 2.0 Gap Assessment Tool</h1>
      </header>

      <main>
        <section className="intro">
          <h2>Welcome</h2>
          <p>
            This tool guides you through the 106 subcategories of the NIST Cybersecurity Framework 2.0
            to help identify gaps between your current and desired cybersecurity maturity levels.
          </p>
        </section>

        <section className="maturity-scale">
          <h3>Maturity Scale (0-5)</h3>
          <ul>
            <li><strong>0 - Not Implemented:</strong> No capability exists</li>
            <li><strong>1 - Initial:</strong> Ad-hoc, reactive processes</li>
            <li><strong>2 - Developing:</strong> Some documented processes</li>
            <li><strong>3 - Defined:</strong> Documented and standardized processes</li>
            <li><strong>4 - Managed:</strong> Monitored and measured processes</li>
            <li><strong>5 - Optimized:</strong> Continuous improvement and automation</li>
          </ul>
        </section>

        <section className="functions">
          <h3>NIST CSF 2.0 Functions</h3>
          <div className="function-grid">
            <Link to="/govern" className="function-card">
              <h4>Govern</h4>
              <p>Organizational cybersecurity risk management strategy</p>
            </Link>
            <Link to="/identify" className="function-card">
              <h4>Identify</h4>
              <p>Asset and risk understanding</p>
            </Link>
            <Link to="/protect" className="function-card">
              <h4>Protect</h4>
              <p>Safeguards implementation</p>
            </Link>
            <Link to="/detect" className="function-card">
              <h4>Detect</h4>
              <p>Anomaly and event identification</p>
            </Link>
            <Link to="/respond" className="function-card">
              <h4>Respond</h4>
              <p>Incident response actions</p>
            </Link>
            <Link to="/recover" className="function-card">
              <h4>Recover</h4>
              <p>Resilience and restoration</p>
            </Link>
          </div>
        </section>

        <section className="navigation">
          <Link to="/overall" className="btn-primary">View Overall Assessment</Link>
        </section>
      </main>
    </div>
  )
}

export default Home
