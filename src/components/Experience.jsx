import './Experience.css'

const Experience = () => {
  const experiences = [
    {
      title: 'Software Developer',
      role: 'Developer',
      type: 'Internship',
      company: 'UPES',
      period: 'Jun 2024 - Aug 2025',
      location: 'Dehradun',
      description: 'Research and Development Internship in UPES campus, dehradun. Where we developed two mobile applications HRIDAY and SULABH for medical analysis of ECG charts and Disability indexing through react-native framework.'
    },
    {
      title: 'Front-end Developer',
      role: 'Developer',
      type: 'Internship',
      company: 'Bytesor',
      period: 'Jun 2023 - Jul 2023',
      location: 'Chennai',
      description: 'Gained experience on Front-end design and development under the guidance of senior developers in Bytesor such as React, React-native, Streamlit and Figma'
    }
  ]

  return (
    <section id="experience" className="experience">
      <div className="section-container">
        <div className="section-number">05</div>
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">
              The <span className="highlight">Experience</span>
            </h2>
            <p className="section-subtitle">
              Building expertise through real-world challenges
            </p>
          </div>
          <div className="experience-list">
            {experiences.map((exp, index) => (
              <div key={index} className="experience-item">
                <div className="experience-header">
                  <div className="experience-title-row">
                    <h3 className="experience-title">{exp.title}</h3>
                    <span className="experience-period">{exp.period}</span>
                  </div>
                  <div className="experience-meta">
                    <span className="experience-company">{exp.company}</span>
                    <span className="experience-separator">·</span>
                    <span className="experience-location">{exp.location}</span>
                    <span className="experience-separator">·</span>
                    <span className="experience-type">{exp.type}</span>
                  </div>
                </div>
                <p className="experience-description">{exp.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience

