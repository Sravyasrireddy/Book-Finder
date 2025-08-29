import React from 'react'
import './Footer.css'

const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <span className="candidate">Candidate ID: <strong>Naukri0925</strong></span>
        <span className="divider">•</span>
        <span className="credit">Built with React + OpenLibrary</span>
      </div>
    </footer>
  )
}

export default Footer
