import './Hero.css'
import { useState, useEffect } from 'react'

const Hero = () => {
  const [profileImage, setProfileImage] = useState(null)

  useEffect(() => {
    // Dynamically import image, handle error if not found
    import('../assets/images/hero/profile.png')
      .then(img => setProfileImage(img.default))
      .catch(() => {
        console.warn('Hero profile image not found. Add src/assets/images/hero/profile.jpg')
        setProfileImage(null)
      })
  }, [])

  const scrollToContact = () => {
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="hero" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-tagline">
            Expert Software Developer
          </div>
          <h1 className="hero-name">
            Deekshith<br />Parthasarathy
          </h1>
          <p className="hero-subtitle">
            Building innovative solutions for tomorrow's challenges.<br />
            Full-stack developer specializing in React Native, React, and cloud technologies.
          </p>
          <div className="hero-cta">
            <button className="cta-button" onClick={scrollToContact}>
              Get In Touch
            </button>
          </div>
        </div>
        {profileImage && (
          <div className="hero-image-wrapper">
            <img 
              src={profileImage} 
              alt="Deekshith Parthasarathy" 
              className="hero-image"
              onError={(e) => {
                e.target.style.display = 'none'
              }}
            />
          </div>
        )}
        <div className="hero-number">01</div>
      </div>
    </section>
  )
}

export default Hero

