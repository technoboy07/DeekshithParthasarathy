import './Contact.css'

const Contact = () => {
  return (
    <section id="contact" className="contact">
      <div className="section-container">
        <div className="section-number">07</div>
        <div className="section-content">
          <div className="section-header">
            <h2 className="section-title">
              Your <span className="highlight">Move</span>
            </h2>
            <p className="section-subtitle">
              Let's build something exceptional together
            </p>
          </div>
          <div className="contact-content">
            <p className="contact-text">
              Ready to turn your vision into reality? Whether you're looking for a full-stack developer 
              to bring your mobile app to life, or need expertise in React Native, cloud infrastructure, 
              or machine learning integration — let's start a conversation.
            </p>
            <div className="contact-cta">
              <a href="mailto:deekshith.parthasarathy@example.com" className="cta-link">
                Email Me
              </a>
              <a href="https://linkedin.com/in/deekshith-parthasarathy" className="cta-link" target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
              <a href="https://github.com/deekshith-parthasarathy" className="cta-link" target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact

