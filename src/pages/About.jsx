import { FaDatabase, FaProjectDiagram, FaRobot, FaShieldAlt } from 'react-icons/fa'
import Card from '../components/Card'
import { CURRENT_TITLE } from '../data/profile'
import './About.css'

const focusAreas = [
  {
    icon: <FaProjectDiagram />,
    title: 'Data Engineering',
    text: 'Pipelines and lakehouses that bring many source systems into one place.',
  },
  {
    icon: <FaDatabase />,
    title: 'Master Data',
    text: 'One source of truth for customers, products, events and employees.',
  },
  {
    icon: <FaShieldAlt />,
    title: 'Data Quality',
    text: 'Automated daily checks that find problems early and get them to the right person.',
  },
  {
    icon: <FaRobot />,
    title: 'AI Tools',
    text: 'Tools that let analysts ask questions in plain language, with people in control.',
  },
]

function About() {
  return (
    <div className="page-container">
      <h2 className="section-title">About Me</h2>

      <Card className="about-bio-card" delay={0.1}>
        <h3>Deepak Sai Madishetty</h3>
        <p className="about-role">{CURRENT_TITLE} at Cardone Ventures</p>
        <p className="about-text">
          I joined Cardone Ventures as its only data analyst, and the job quickly grew to cover
          data engineering and product management too. Today I own more than 50 production
          pipelines and lead the data modeling behind the company&apos;s single source of truth.
        </p>
        <p className="about-text">
          I like building with AI, not just using it. When requests outgrew my time, I built
          deep-dive, a tool that lets analysts ask questions in plain language and cuts a
          typical analysis from about 2 hours to 3 minutes.
        </p>
        <p className="about-text">
          Before that, I was a data engineer at DBS Tech India, moving terabyte-scale banking
          data to the cloud. I have a master&apos;s in Computer Science from Arizona State
          University.
        </p>
      </Card>

      <h3 className="about-subtitle">What I Do</h3>
      <div className="focus-grid">
        {focusAreas.map((area, index) => (
          <Card key={area.title} delay={0.1 + index * 0.05}>
            <div className="focus-icon">{area.icon}</div>
            <h4>{area.title}</h4>
            <p>{area.text}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default About
