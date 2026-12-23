import { motion } from 'framer-motion'
import { FaArrowRight, FaGithub, FaLinkedin } from 'react-icons/fa'
import FloatingButton from '../components/FloatingButton'
import ResumeButton from '../components/ResumeButton'
import Card from '../components/Card'
import { GITHUB_URL, LINKEDIN_URL } from '../data/profile'
import photo from '../assets/deepak.jpg'
import './Home.css'

function Home() {
  return (
    <div className="home">
      <div className="home-hero">
        <div className="home-hero-content">
          <motion.p
            className="home-greeting"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            Hello, I'm
          </motion.p>
          <motion.h1
            className="home-name"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="gradient-text">Deepak Sai</span>
            <br />
            Madishetty
          </motion.h1>
          <motion.p
            className="home-tagline"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            I build the data pipelines, lakehouses and AI tools that turn scattered company
            data into answers people can trust.
          </motion.p>
          <motion.div
            className="home-buttons"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.45 }}
          >
            <FloatingButton to="/contact">
              Get in Touch <FaArrowRight />
            </FloatingButton>
            <ResumeButton />
          </motion.div>
          <div className="home-social">
            <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
          </div>
        </div>

        <motion.div
          className="home-hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          <img className="home-photo" src={photo} width="800" height="1000" alt="Deepak Sai Madishetty" />
        </motion.div>
      </div>

      <div className="home-highlights">
        <Card delay={0.1}>
          <div className="highlight-number">3+</div>
          <div className="highlight-label">Years in data engineering and analytics</div>
        </Card>
        <Card delay={0.2}>
          <div className="highlight-number">50+</div>
          <div className="highlight-label">Production pipelines owned</div>
        </Card>
        <Card delay={0.3}>
          <div className="highlight-number">M.S.</div>
          <div className="highlight-label">Computer Science, Arizona State University</div>
        </Card>
      </div>
    </div>
  )
}

export default Home
