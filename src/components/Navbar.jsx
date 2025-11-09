import { useState, useEffect } from 'react'
import './Navbar.css'

const Navbar = ({ scrollY }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    setIsScrolled(scrollY > 50)
  }, [scrollY])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMenuOpen(false)
    }
  }

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <div className="nav-logo" onClick={() => scrollToSection('hero')}>
          Deekshith Parthasarathy
        </div>
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <div className="nav-item" onClick={() => scrollToSection('about')}>
            About
          </div>
          <div className="nav-item" onClick={() => scrollToSection('skills')}>
            Skills
          </div>
          <div className="nav-item" onClick={() => scrollToSection('projects')}>
            Projects
          </div>
          <div className="nav-item" onClick={() => scrollToSection('experience')}>
            Experience
          </div>
          <div className="nav-item" onClick={() => scrollToSection('contact')}>
            Contact
          </div>
        </div>
        <button 
          className="nav-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar

