import { FaLinkedin, FaEnvelope, FaGithub } from 'react-icons/fa'
import { EMAIL, GITHUB_URL, LINKEDIN_URL } from '../data/profile'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-name">Deepak Sai Madishetty</p>
        <div className="footer-links">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
            <FaLinkedin /> LinkedIn
          </a>
          <a href={`mailto:${EMAIL}`}>
            <FaEnvelope /> Email
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
            <FaGithub /> GitHub
          </a>
        </div>
        <p className="footer-copy">&copy; {new Date().getFullYear()} Deepak Sai Madishetty. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
