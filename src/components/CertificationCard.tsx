import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { linkedInCertifications, type Certification } from '../data/certifications'
import { GlassCard } from './GlassCard'

export function CertificationCard({ cert }: { cert: Certification }) {
  return (
    <GlassCard as="article" className={`cert-card ${cert.featured ? 'is-featured' : ''}`} tint={cert.tint}>
      <div className="cert-card-top">
        <span className="cert-monogram" aria-hidden="true">{cert.monogram}</span>
        <div className="cert-dates">
          <span>Issued {cert.issued}</span>
          {cert.expires && <span>Valid to {cert.expires}</span>}
        </div>
        {cert.featured && <BadgeCheck className="cert-check" size={18} aria-label="Current credential" />}
      </div>
      <div className="cert-card-body">
        <span className="cert-issuer">{cert.issuer}</span>
        <h3>{cert.name}</h3>
        {cert.skills && (
          <ul className="cert-skills" aria-label="Skills">
            {cert.skills.map((skill) => <li key={skill}>{skill}</li>)}
          </ul>
        )}
      </div>
      <div className="cert-card-foot">
        {cert.credentialId ? (
          <span className="cert-id" title={cert.credentialId}>ID {cert.credentialId}</span>
        ) : <span />}
        <a
          className="glass-button"
          href={cert.credentialUrl ?? linkedInCertifications}
          target="_blank"
          rel="noreferrer"
        >
          Verify <ArrowUpRight size={12} />
        </a>
      </div>
    </GlassCard>
  )
}
