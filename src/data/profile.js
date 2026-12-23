export const EMAIL = 'deepaksaimadishetty7@gmail.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/deepaksaimadishetty'
export const GITHUB_URL = 'https://github.com/DeepakSaiMadishetty'
export const LOCATION = 'Tempe, AZ'

// The promotion takes effect in January 2027, so the title switches on that date.
export const CURRENT_TITLE =
  new Date() >= new Date(2027, 0, 1) ? 'Senior Data Analyst' : 'Data Analyst'

// Served from public/ so downloads keep this exact file name.
// The file is public, including the phone number on it.
export const RESUME_FILENAME = 'Deepak_Madishetty_Resume.pdf'
export const RESUME_URL = `/${RESUME_FILENAME}`
