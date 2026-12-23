import Card from './Card'
import './FeaturedProject.css'

function FeaturedProject({ project }) {
  return (
    <Card className="featured" delay={0.05}>
      <div className="project-type">Featured project</div>
      <h3 className="featured-title">{project.title}</h3>
      <p className="featured-lead">{project.lead}</p>

      <dl className="featured-results">
        {project.results.map((result) => (
          <div key={result.value}>
            <dt>{result.value}</dt>
            <dd>{result.label}</dd>
          </div>
        ))}
      </dl>

      <h4 className="featured-heading">How it works</h4>
      <div className="featured-flow">
        <p className="featured-end">{project.flowStart}</p>
        <ol className="featured-steps" style={{ '--steps': project.steps.length }}>
          {project.steps.map((step) => (
            <li key={step.name}>
              <strong>{step.name}</strong>
              <span>{step.detail}</span>
            </li>
          ))}
        </ol>
        <p className="featured-end">{project.flowEnd}</p>
      </div>
      {project.flowNote && <p className="featured-loop">{project.flowNote}</p>}

      <div className="featured-story">
        {project.story.map((part) => (
          <div key={part.heading}>
            <h4 className="featured-heading">{part.heading}</h4>
            <p>{part.text}</p>
          </div>
        ))}
      </div>

      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag} className="project-tag">{tag}</span>
        ))}
      </div>
      <p className="project-private">Professional work, code is private</p>
    </Card>
  )
}

export default FeaturedProject
