import './About.css'
import { useState, useEffect } from 'react'

const About = () => {
  const [aboutImage, setAboutImage] = useState(null)

  useEffect(() => {
    import('../assets/images/about/professional.jpg')
      .then(img => setAboutImage(img.default))
      .catch(() => {
        console.warn('About image not found. Add src/assets/images/about/professional.jpg')
        setAboutImage(null)
      })
  }, [])

  return (
    <section id="about" className="about">
      <div className="section-container">
        <div className="section-number">02</div>
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">
              Not Everyone<br />
              Gets Here.<br />
              <span className="highlight">You Did.</span>
            </h2>
            <p className="section-subtitle">
              The strategy behind exceptional software development
            </p>
          </div>
          <div className="about-content">
            {aboutImage && (
              <div className="about-image-wrapper">
                <img 
                  src={aboutImage} 
                  alt="Professional Development" 
                  className="about-image"
                  onError={(e) => {
                    e.target.style.display = 'none'
                  }}
                />
              </div>
            )}
            <div className="about-text">
              <p>
                You've already proven you can build. The real question is not whether you're capable of more, 
                but why you haven't stepped into it yet — and what's really standing in your way.
              </p>
              <p>
                This is development for high achievers who want strategic change.
              </p>
              <p>
                I work with cutting-edge technologies — React Native, React, Python, and cloud infrastructure — 
                to create solutions that matter. From healthcare applications that bridge accessibility gaps 
                to fitness platforms that engage communities, every project is built with purpose and precision.
              </p>
              <p>
                You don't need someone to teach you how to code; you've mastered that already.
              </p>
              <p>
                What you need is a developer who understands that exceptional software isn't just about 
                functionality — it's about creating experiences that transform how people interact with technology.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About

