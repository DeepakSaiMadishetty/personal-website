import Card from '../components/Card'
import './Skills.css'

const skillCategories = [
  {
    title: 'Master Data Management (MDM)',
    skills: [
      'Profisee',
      'Single Source of Truth',
      'Domain Modeling',
      'Customer, Product, Event and Employee Data',
      'Duplicate Resolution',
    ],
    color: '#C2410C',
  },
  {
    title: 'Data Modeling',
    skills: [
      'Dimensional Modeling',
      'Star Schema',
      'Snowflake Schema',
      'Fact and Dimension Tables',
      'Semantic Models',
      'OLAP',
    ],
    color: '#BE123C',
  },
  {
    title: 'Data Engineering',
    skills: [
      'ETL/ELT Pipelines',
      'Medallion Architecture',
      'Incremental Loads',
      'Data Quality Checks',
      'Exception Reporting',
      'Pipeline Monitoring',
    ],
    color: '#B45309',
  },
  {
    title: 'Storage and Warehousing',
    skills: [
      'Microsoft Fabric',
      'OneLake',
      'Azure Data Lake',
      'Delta Lake',
      'Data Lakehouse',
      'Data Warehouse',
    ],
    color: '#A16207',
  },
  {
    title: 'Processing and Orchestration',
    skills: [
      'Apache Spark',
      'Hadoop',
      'Fabric Pipelines',
      'Airflow',
      'Azure DevOps CI/CD',
    ],
    color: '#9A3412',
  },
  {
    title: 'Languages',
    skills: [
      'SQL (T-SQL)',
      'Python',
      'PySpark',
      'Java',
      'Shell',
    ],
    color: '#C2410C',
  },
  {
    title: 'Generative AI',
    skills: [
      'MCP Servers',
      'Semantic Layers',
      'AI-assisted Querying',
      'Human Review',
    ],
    color: '#BE123C',
  },
  {
    title: 'Security and Tools',
    skills: [
      'IAM',
      'Azure Key Vault',
      'Power BI',
      'Git',
      'Grafana',
    ],
    color: '#B45309',
  },
]

function Skills() {
  return (
    <div className="page-container">
      <h2 className="section-title">Technical Skills</h2>

      <div className="skills-grid">
        {skillCategories.map((category, index) => (
          <Card key={index} className="skill-category-card" delay={index * 0.1}>
            <div
              className="skill-category-bar"
              style={{ background: category.color }}
            />
            <h3 className="skill-category-title">{category.title}</h3>
            <div className="skill-chips">
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  className="skill-chip"
                  style={{
                    borderColor: category.color,
                    color: category.color,
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Skills
