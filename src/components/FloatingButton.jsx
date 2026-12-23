import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './FloatingButton.css'

const MotionLink = motion.create(Link)

// Renders a router link (`to`), a file or external link (`href`), or a button.
function FloatingButton({ children, to, href, download, onClick, className = '' }) {
  let Component = motion.button
  let linkProps = {}

  if (to) {
    Component = MotionLink
    linkProps = { to }
  } else if (href) {
    Component = motion.a
    linkProps = download
      ? { href, download }
      : { href, target: '_blank', rel: 'noopener noreferrer' }
  }

  return (
    <Component
      className={`floating-btn ${className}`}
      onClick={onClick}
      whileHover={{ scale: 1.05, y: -3 }}
      whileTap={{ scale: 0.95 }}
      animate={{
        y: [0, -6, 0],
      }}
      transition={{
        y: {
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        },
      }}
      {...linkProps}
    >
      {children}
    </Component>
  )
}

export default FloatingButton
