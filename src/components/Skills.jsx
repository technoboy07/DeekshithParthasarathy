import './Skills.css'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      skills: ['C', 'Java', 'Python', 'JavaScript (ES5/ES6)', 'TypeScript']
    },
    {
      title: 'Languages and Frameworks',
      skills: ['React Native', 'React']
    },
    {
      title: 'Tools and Technologies',
      skills: ['MySQL', 'Git', 'AWS', 'MongoDB']
    }
  ]

  return (
    <section id="skills" className="skills">
      <div className="section-container">
        <div className="section-number">03</div>
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">
              The <span className="highlight">Technology Stack</span>
            </h2>
            <p className="section-subtitle">
              Building with the tools that matter
            </p>
          </div>
          <div className="skills-grid">
            {skillCategories.map((category, index) => (
              <div key={index} className="skill-category">
                <h3 className="category-title">{category.title}</h3>
                <div className="skills-list">
                  {category.skills.map((skill, skillIndex) => (
                    <div key={skillIndex} className="skill-item">
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Skills

