// Certifications shown on the Certifications tab and the About tab.
// Source: LinkedIn "Licenses & certifications" (linkedin.com/in/alphacentauric).
// To add one, append an entry. `issued` and `credentialUrl` are optional: leave them out rather than guess.

export type Certification = {
  name: string
  issuer: string
  /** Two-letter badge shown on the card. */
  monogram: string
  issued?: string
  credentialUrl?: string
  tint: string
}

export const linkedInCertifications =
  'https://www.linkedin.com/in/alphacentauric/details/certifications/'

export const certifications: Certification[] = [
  {
    name: 'AWS Certified Generative AI Developer – Professional',
    issuer: 'Amazon Web Services',
    monogram: 'AWS',
    tint: '255 153 0',
  },
  {
    name: 'Google Professional Machine Learning Engineer',
    issuer: 'Google Cloud',
    monogram: 'G',
    tint: '66 133 244',
  },
  {
    name: 'Claude Certified Architect',
    issuer: 'Anthropic',
    monogram: 'A',
    tint: '204 120 92',
  },
]
