import './Education.css'

const Education = () => {
  return (
    <section id="education" className="education">
      <div className="section-container">
        <div className="section-number">06</div>
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">
              The <span className="highlight">Foundation</span>
            </h2>
            <p className="section-subtitle">
              Building knowledge, building the future
            </p>
          </div>
          <div className="education-item">
            <div className="education-header">
              <h3 className="education-degree">B.Tech · Computer Science and Engineering</h3>
              <span className="education-year">2026</span>
            </div>
            <p className="education-institution">SRM IST - Kattankulathur</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Education

