import React from 'react';
import Header from '../components/Header';

function Overall() {
  return (
    <div className="overall-page">
      <Header />

      <main>
        <section className="summary">
          <h2>Summary</h2>
          <p>This page will display overall gap analysis across all NIST CSF 2.0 functions.</p>
        </section>

        <section className="charts">
          <h3>Gap Analysis Charts</h3>
          <div className="chart-placeholder">
            <p>Charts will be displayed here (Radar/Bar charts)</p>
          </div>
        </section>

        <section className="export">
          <h3>Export Results</h3>
          <button className="btn-primary">Export to PDF</button>
          <button className="btn-primary">Export to CSV</button>
        </section>
      </main>
    </div>
  )
}

export default Overall
