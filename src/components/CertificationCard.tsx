import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { linkedInCertifications, type Certification } from '../data/certifications'
import { GlassCard } from './GlassCard'

export function CertificationCard({ cert }: { cert: Certification }) {
  return (
    <GlassCard as="article" className="cert-card" tint={cert.tint}>
      <div className="cert-card-top">
        <span className="cert-monogram" aria-hidden="true">{cert.monogram}</span>
        <BadgeCheck className="cert-check" size={18} aria-label="Verified credential" />
      </div>
      <div className="cert-card-body">
        <span className="cert-issuer">{cert.issuer}</span>
        <h3>{cert.name}</h3>
        {cert.issued && <span className="cert-issued">Issued {cert.issued}</span>}
      </div>
      <a
        className="glass-button"
        href={cert.credentialUrl ?? linkedInCertifications}
        target="_blank"
        rel="noreferrer"
      >
        {cert.credentialUrl ? 'Show credential' : 'View on LinkedIn'} <ArrowUpRight size={12} />
      </a>
    </GlassCard>
  )
}
