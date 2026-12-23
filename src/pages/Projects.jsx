import Card from '../components/Card'
import FeaturedProject from '../components/FeaturedProject'
import { FaGithub } from 'react-icons/fa'
import { featuredProjects } from '../data/featuredProjects'
import './Projects.css'

const projects = [
  {
    title: 'Azure Data Lakehouse',
    period: '2024 - Present',
    type: 'Professional Project',
    description:
      'One place for company-wide reporting at Cardone Ventures, built as a medallion lakehouse on Microsoft Fabric.',
    highlights: [
      'Brings together 10 source systems and more than 200 tables.',
      'Runs on 50+ production pipelines, the largest processing 2M+ records a day.',
      'Uses incremental loads, optimized Delta tables and OLAP warehouses.',
      'Shares one source of truth for customers, products, events and employees through Profisee.',
    ],
    tags: ['Microsoft Fabric', 'PySpark', 'SQL', 'Delta Lake', 'Profisee MDM'],
  },
  {
    title: 'Notion Productivity Tracker',
    period: '2026',
    type: 'Personal Project',
    description:
      'A habit and productivity tracker that lives in Notion, with a GitHub-style heatmap of the whole year.',
    highlights: [
      'Sets up the Notion databases and monthly tracker entries from a script.',
      'Turns daily check-ins into a yearly heatmap and an interactive tracker page.',
      'Retries automatically when the Notion API is busy or briefly unavailable.',
    ],
    tags: ['Python', 'Notion API', 'HTML'],
    repo: 'https://github.com/DeepakSaiMadishetty/notion-productivity-template',
  },
  {
    title: 'This Website',
    period: '2026',
    type: 'Personal Project',
    description:
      'The portfolio you are looking at. Next up is an assistant that answers questions about my work.',
    highlights: [
      'Built with React and Vite, with motion that respects reduced-motion settings.',
      'Deployed to Vercel through GitHub Actions.',
    ],
    tags: ['React', 'Vite', 'Framer Motion', 'Vercel'],
    repo: 'https://github.com/DeepakSaiMadishetty/personal-website',
  },
  {
    title: 'Event Survey Automation',
    period: '2024',
    type: 'Professional Project',
    description:
      'Automated survey collection and reporting for 40 client-facing events with 10,000 attendees.',
    highlights: [
      'Built with Microsoft Power Pages, Power Automate and Power BI.',
      'Reports on event experience, attendee counts and product sales.',
    ],
    tags: ['Power Pages', 'Power Automate', 'Power BI'],
  },
]

function Projects() {
  return (
    <div className="page-container">
      <h2 className="section-title">Projects</h2>

      {featuredProjects.map((project) => (
        <FeaturedProject key={project.title} project={project} />
      ))}

      <div className="projects-grid">
        {projects.map((project, index) => (
          <Card key={project.title} className="project-card" delay={index * 0.12}>
            <div className="project-type">{project.type}</div>
            <h3 className="project-title">{project.title}</h3>
            <span className="project-period">{project.period}</span>
            <p className="project-description">{project.description}</p>
            <ul className="project-highlights">
              {project.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="project-tags">
              {project.tags.map((tag) => (
                <span key={tag} className="project-tag">
                  {tag}
                </span>
              ))}
            </div>
            {project.repo ? (
              <a
                className="project-link"
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} code on GitHub`}
              >
                <FaGithub /> View code
              </a>
            ) : (
              <p className="project-private">Professional work, code is private</p>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Projects
