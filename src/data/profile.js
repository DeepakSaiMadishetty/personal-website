export const EMAIL = 'deepaksaimadishetty7@gmail.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/deepaksaimadishetty'
export const GITHUB_URL = 'https://github.com/DeepakSaiMadishetty'
export const LOCATION = 'Tempe, AZ'

// The promotion takes effect in January 2027, so the title switches on that date.
export const CURRENT_TITLE =
  new Date() >= new Date(2027, 0, 1) ? 'Senior Data Analyst' : 'Data Analyst'

// Resume links appear only when src/assets/resume.pdf exists at build time.
// Use a copy without a phone number: this file is public.
const resumeFiles = import.meta.glob('../assets/resume.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
})
export const RESUME_URL = Object.values(resumeFiles)[0] ?? null
export const RESUME_FILENAME = 'Deepak_Sai_Madishetty_Resume.pdf'
