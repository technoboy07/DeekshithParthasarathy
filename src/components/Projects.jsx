import './Projects.css'
import { useState, useEffect } from 'react'

const Projects = () => {
  const [images, setImages] = useState({
    hriday: null,
    sulabh: null,
    srmfit: null,
    inknation: null
  })

  useEffect(() => {
    // Load all project images dynamically
    Promise.all([
      import('../assets/images/projects/Hriday_logo.png').then(img => ({ key: 'hriday', src: img.default })).catch(() => ({ key: 'hriday', src: null })),
      import('../assets/images/projects/sulabh.png').then(img => ({ key: 'sulabh', src: img.default })).catch(() => ({ key: 'sulabh', src: null })),
      import('../assets/images/projects/srmfit.png').then(img => ({ key: 'srmfit', src: img.default })).catch(() => ({ key: 'srmfit', src: null })),
      import('../assets/images/projects/inknation.png').then(img => ({ key: 'inknation', src: img.default })).catch(() => ({ key: 'inknation', src: null }))
    ]).then(results => {
      const loadedImages = {}
      results.forEach(({ key, src }) => {
        loadedImages[key] = src
      })
      setImages(loadedImages)
    })
  }, [])

  const projects = [
    {
      title: 'HRIDAY: ECG TAGGING',
      period: 'Jun 2024 - Jul 2024',
      organization: 'UPES School of Computing',
      technologies: ['Python', 'Flask', 'React Native', 'AWS', 'Machine Learning'],
      description: 'This research has developed an intelligent decision support system, implemented as a mobile application for detecting CVD abnormalities in ECG traces. Leveraging an advanced machine learning model based on EMD, the system analyzes ECG images captured or uploaded by users. The app backend infrastructure, hosted on AWS servers and utilizing the Flask framework, ensures scalable, secure, and efficient processing of data. This approach facilitates the effective triaging of cases from a diverse population.',
      image: images.hriday
    },
    {
      title: 'SULABH: Disability Indexing',
      period: 'Jun 2024 - Jul 2024',
      organization: 'UPES School of Computing',
      technologies: ['React Native', 'MySQL', 'Flask'],
      description: 'Developed a cross-platform mobile application using React Native to assist doctors in conducting Disability Indexing directly through their smartphones. Integrated MySQL and Flask for secure data storage and processing, enabling healthcare professionals to efficiently collect, analyze, and store patient data. Designed the system to be lightweight and accessible, ensuring usability in rural and underprivileged regions with limited infrastructure. This solution aimed to bridge the healthcare accessibility gap by empowering doctors to evaluate patients who are otherwise unable to reach medical facilities, thereby improving inclusivity in healthcare services.',
      image: images.sulabh
    },
    {
      title: 'SRMFIT',
      period: 'Dec 2024 - Aug 2025',
      organization: 'SRMIST',
      technologies: ['React Native', 'MySQL', 'Python', 'FastAPI'],
      description: 'Fitness app for SRM students to actively participate in physical activities such as swimming, basketball and track activities. Includes a credit based reward system to let students compete for leaderboard position rewards that include incentives within the college.',
      image: images.srmfit
    },
    {
      title: 'InkNation',
      period: 'Jun 2025 - Aug 2025',
      organization: 'Freelance',
      technologies: ['React JS', 'Node JS', 'MongoDB', 'Python', 'MySQL', 'AWS', 'Unity', 'UseGLTF', 'UseDecal'],
      description: 'A Tattoo visualization Webapp for Tattoo studios that help customers visualize their tattoos on a 3D tattoo replica developed using Unity\'s UMA(Unity Multipurpose Avatar system). Facilitated by React JS libraries for implying the tattoo designs on the 3D models and decals and edit them using UseDecal library and UseGLTF library to import 3D models. This will help Tattoo studios to improve their customer reach by 30% and reach bigger customer satisfaction.',
      image: images.inknation
    }
  ]

  return (
    <section id="projects" className="projects">
      <div className="section-container">
        <div className="section-number">04</div>
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">
              The <span className="highlight">Projects</span>
            </h2>
            <p className="section-subtitle">
              Building solutions that make a difference
            </p>
          </div>
          <div className="projects-list">
            {projects.map((project, index) => (
              <div key={index} className={`project-card ${!project.image ? 'no-image' : ''}`}>
                {project.image && (
                  <div className="project-image-wrapper">
                    <img 
                      src={project.image} 
                      alt={project.title} 
                      className="project-image"
                      onError={(e) => {
                        e.target.style.display = 'none'
                      }}
                    />
                  </div>
                )}
                <div className="project-content">
                  <div className="project-header">
                    <div className="project-title-row">
                      <h3 className="project-title">{project.title}</h3>
                      <span className="project-period">{project.period}</span>
                    </div>
                    <p className="project-organization">{project.organization}</p>
                  </div>
                  <div className="project-technologies">
                    {project.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="project-description">{project.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Projects

