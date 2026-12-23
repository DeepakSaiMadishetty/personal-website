import { useState } from 'react'
import Card from '../components/Card'
import ResumeButton from '../components/ResumeButton'
import { FaBriefcase } from 'react-icons/fa'
import { CURRENT_TITLE } from '../data/profile'
import './Experience.css'

const VISIBLE_HIGHLIGHTS = 4

const experiences = [
  {
    company: 'Cardone Ventures',
    location: 'Scottsdale, AZ',
    role: CURRENT_TITLE,
    period: 'Oct 2024 - Present',
    highlights: [
      'Own 50+ production ETL/ELT pipelines in Microsoft Fabric (PySpark, SQL), the largest processing 2M+ records a day.',
      'Replaced about 10 separate customer databases with one source of truth by leading data modeling and table design for the Customer, Product, Event and Employee domains in Profisee, a Master Data Management (MDM) platform.',
      'Reduced data exceptions from 3,000+ at launch to 4–5 new a day within 6 months by designing a dimensional warehouse and automated daily data quality tests.',
      'Cut a typical ad hoc analysis from about 2 hours to 3 minutes by creating deep-dive, a generative AI tool with a semantic layer, memory and query engine.',
      'Centralized 10 source systems (200+ tables) for company-wide reporting by building a medallion lakehouse with incremental loads, optimized Delta tables and OLAP warehouses.',
      'Brought most new exceptions to same-day resolution by automating daily alerts to the people who own each domain, and tracking who resolved what, and how, in Power BI.',
      'Cleared about 600 duplicate MDM records, an estimated 50 hours of manual work, using deep-dive with human approval for high-risk actions.',
      'Helped shrink operations from 4,000+ spreadsheets to about 30, cutting manual work by an estimated 70% in most departments, by automating tables and helping lead the design of EventsFlow, an event tool.',
      'Delivered the Customer 360 data model and a 2-customer demo in about 3 months by integrating 12 source systems, and lead the build toward a 2027 launch.',
      'Standardized development for a team of 5 through training on Git, documentation and Agile, and set up access control and secrets management with security engineers.',
    ],
  },
  {
    company: 'DBS Tech India',
    location: 'Hyderabad, India',
    role: 'Data Engineer',
    period: 'Jul 2021 - Jul 2022',
    highlights: [
      'Moved terabyte-scale customer, trade and loan data from Oracle and mainframe systems into Azure Data Lake by building ETL/ELT pipelines with Hadoop and Spark.',
      'Made end-to-end pipelines 40% faster by tuning complex SQL and rebuilding legacy SSIS packages as PySpark jobs.',
      'Reduced manual QA effort by 60% by automating data validation and reconciliation in PySpark and SQL.',
      'Supported reporting for 100+ Finance and Risk users by implementing star and snowflake dimensional models with data architects.',
      'Lowered average incident triage time by 15% through Airflow orchestration, dependency mapping and Grafana alerting.',
    ],
  },
]

function Highlights({ items }) {
  const [expanded, setExpanded] = useState(false)
  // Hiding a single item saves no space, so only collapse longer lists.
  const collapsible = items.length > VISIBLE_HIGHLIGHTS + 1
  const shown = expanded || !collapsible ? items : items.slice(0, VISIBLE_HIGHLIGHTS)

  return (
    <>
      <ul className="timeline-highlights">
        {shown.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {collapsible && (
        <button
          type="button"
          className="timeline-toggle"
          aria-expanded={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? 'Show less' : `Show ${items.length - VISIBLE_HIGHLIGHTS} more`}
        </button>
      )}
    </>
  )
}

function Experience() {
  return (
    <div className="page-container">
      <h2 className="section-title">Work Experience</h2>

      <div className="experience-resume">
        <ResumeButton />
      </div>

      <div className="timeline">
        {experiences.map((exp, index) => (
          <div key={exp.company} className="timeline-item">
            <div className="timeline-dot">
              <FaBriefcase />
            </div>
            <Card delay={index * 0.15}>
              <div className="timeline-header">
                <div>
                  <h3 className="timeline-company">{exp.company}</h3>
                  <p className="timeline-role">{exp.role}</p>
                  <p className="timeline-location">{exp.location}</p>
                </div>
                <span className="timeline-period">{exp.period}</span>
              </div>
              <Highlights items={exp.highlights} />
            </Card>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Experience
