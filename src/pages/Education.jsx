import Card from '../components/Card'
import { FaGraduationCap, FaAward } from 'react-icons/fa'
import './Education.css'

const degrees = [
  {
    name: 'Master of Science in Computer Science',
    school: 'Arizona State University, Tempe, AZ',
    gpa: '3.89',
    date: 'May 2024',
  },
  {
    name: 'Bachelor of Technology in Computer Science',
    school: 'VNR VJIET, Hyderabad, India',
    gpa: '3.90',
    date: 'June 2021',
  },
]

function Education() {
  const coursework = [
    'Information Assurance and Security',
    'Data Processing at Scale',
    'Data Mining',
    'Statistical Machine Learning',
  ]

  return (
    <div className="page-container">
      <h2 className="section-title">Education</h2>

      {degrees.map((degree, index) => (
        <Card key={degree.name} className="edu-main-card" delay={0.1 + index * 0.1}>
          <div className="edu-icon">
            <FaGraduationCap />
          </div>
          <div className="edu-details">
            <h3>{degree.name}</h3>
            <p className="edu-school">{degree.school}</p>
            <div className="edu-meta">
              <span className="edu-gpa">GPA: {degree.gpa}</span>
              <span className="edu-date">Graduated {degree.date}</span>
            </div>
          </div>
        </Card>
      ))}

      <h3 className="subsection-title">Graduate Coursework</h3>
      <div className="coursework-grid">
        {coursework.map((course, index) => (
          <Card key={course} className="coursework-card" delay={0.1 + index * 0.08}>
            <FaAward className="coursework-icon" />
            <span>{course}</span>
          </Card>
        ))}
      </div>
    </div>
  )
}

export default Education
