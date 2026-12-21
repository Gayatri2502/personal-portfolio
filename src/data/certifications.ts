// Certifications shown on the Certifications tab and the About tab.
// Source: LinkedIn "Licenses & certifications" (linkedin.com/in/alphacentauric), Dec 2026.
// To add one, append an entry. Leave optional fields out rather than guess.

export type Certification = {
  name: string
  issuer: string
  /** Short badge text shown on the card. */
  monogram: string
  issued: string
  expires?: string
  credentialId?: string
  credentialUrl?: string
  skills?: string[]
  /** Shown first and on the About tab. */
  featured?: boolean
  tint: string
}

export const linkedInCertifications =
  'https://www.linkedin.com/in/alphacentauric/details/certifications/'

export const certifications: Certification[] = [
  {
    name: 'Codex Solutions Practitioner',
    issuer: 'OpenAI',
    monogram: 'AI',
    issued: 'Dec 2026',
    expires: 'Dec 2027',
    credentialId: '202410614',
    featured: true,
    tint: '16 163 127',
  },
  {
    name: 'API Deployment Practitioner',
    issuer: 'OpenAI',
    monogram: 'AI',
    issued: 'Dec 2026',
    expires: 'Dec 2027',
    credentialId: '202390842',
    featured: true,
    tint: '16 163 127',
  },
  {
    name: 'AWS Certified Generative AI Developer – Professional',
    issuer: 'Amazon Web Services',
    monogram: 'AWS',
    issued: 'Jun 2026',
    expires: 'Jun 2029',
    credentialId: 'a6d567bd0ea94bc9b80549434161de00',
    skills: ['AI Agents', 'AI Ethics'],
    featured: true,
    tint: '255 153 0',
  },
  {
    name: 'Claude Certified Associate – Foundations',
    issuer: 'Anthropic',
    monogram: 'A\\',
    issued: 'Sep 2026',
    expires: 'Sep 2027',
    skills: ['Claude Projects', 'Knowledge Management'],
    featured: true,
    tint: '204 120 92',
  },
  {
    name: 'Claude Certified Architect – Foundations',
    issuer: 'Anthropic',
    monogram: 'A\\',
    issued: 'Aug 2026',
    expires: 'Aug 2027',
    skills: ['Large Language Models', 'Context Management'],
    featured: true,
    tint: '204 120 92',
  },
  {
    name: 'Data Analysis with R Programming',
    issuer: 'Google',
    monogram: 'G',
    issued: 'Apr 2024',
    credentialId: '4EC3EZBYN8SY',
    skills: ['Data Analysis'],
    tint: '66 133 244',
  },
  {
    name: 'Flutter Android Development',
    issuer: 'Boostmysites',
    monogram: 'BM',
    issued: 'May 2023',
    skills: ['Flutter', 'Computer Science'],
    tint: '84 110 255',
  },
  {
    name: 'Data Analytics and Visualisation Virtual Experience',
    issuer: 'Accenture',
    monogram: '>',
    issued: 'Jan 2023',
    credentialId: 'nP93Macdi8KKRj8mu',
    skills: ['Microsoft Excel', 'Data Analysis'],
    tint: '161 0 255',
  },
  {
    name: 'Python Programming',
    issuer: 'AICPE – All India Council for Professional Excellence',
    monogram: 'Py',
    issued: 'Sep 2022',
    credentialId: '22TB96142690109110',
    skills: ['Python', 'VS Code'],
    tint: '55 118 171',
  },
  {
    name: 'C Programming',
    issuer: 'AICPE – All India Council for Professional Excellence',
    monogram: 'C',
    issued: 'Oct 2021',
    credentialId: '9910018071',
    skills: ['C'],
    tint: '98 112 140',
  },
  {
    name: 'Maharashtra State Certificate in Information Technology',
    issuer: 'Maharashtra Knowledge Corporation Limited (MKCL)',
    monogram: 'MS',
    issued: 'Jul 2014',
    credentialId: '1113023',
    tint: '230 120 40',
  },
]
