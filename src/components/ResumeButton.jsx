import { FaDownload } from 'react-icons/fa'
import FloatingButton from './FloatingButton'
import { RESUME_FILENAME, RESUME_URL } from '../data/profile'

function ResumeButton() {
  if (!RESUME_URL) return null

  return (
    <FloatingButton
      href={RESUME_URL}
      download={RESUME_FILENAME}
      className="floating-btn--secondary"
    >
      <FaDownload /> Download Resume
    </FloatingButton>
  )
}

export default ResumeButton
