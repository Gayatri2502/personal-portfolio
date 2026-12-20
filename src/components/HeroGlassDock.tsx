import { ArrowUpRight, Award, BriefcaseBusiness, FlaskConical } from 'lucide-react'
import { certifications } from '../data/certifications'
import { labProjects } from '../data/lab'
import { GlassCard } from './GlassCard'

type HeroGlassDockProps = {
  onOpenLab: () => void
  onOpenCertifications: () => void
}

/** Glass cards floating over the home hero. */
export function HeroGlassDock({ onOpenLab, onOpenCertifications }: HeroGlassDockProps) {
  const liveCount = labProjects.filter((project) => project.live).length

  return (
    <div className="hero-dock" aria-label="Highlights">
      <GlassCard className="dock-card dock-lab" tint="255 72 41">
        <button type="button" className="dock-card-hit" onClick={onOpenLab} aria-label="Open the AI Lab" />
        <div className="dock-card-head">
          <FlaskConical size={15} aria-hidden="true" />
          <span>AI Lab</span>
          <ArrowUpRight className="dock-arrow" size={14} aria-hidden="true" />
        </div>
        <strong>{labProjects.length} experiments</strong>
        <small>{liveCount} with live demos</small>
        <div className="dock-thumbs" aria-hidden="true">
          {labProjects.slice(0, 4).map((project) => (
            <img key={project.name} src={project.image} alt="" loading="lazy" />
          ))}
        </div>
      </GlassCard>

      <GlassCard className="dock-card" tint="66 133 244">
        <button
          type="button"
          className="dock-card-hit"
          onClick={onOpenCertifications}
          aria-label="Open certifications"
        />
        <div className="dock-card-head">
          <Award size={15} aria-hidden="true" />
          <span>Certified</span>
          <ArrowUpRight className="dock-arrow" size={14} aria-hidden="true" />
        </div>
        <strong>{certifications.length} certifications</strong>
        <small>{[...new Set(certifications.map((cert) => cert.issuer.split(' ')[0]))].join(' · ')}</small>
      </GlassCard>

      <GlassCard className="dock-card" tint="46 196 140">
        <div className="dock-card-head">
          <BriefcaseBusiness size={15} aria-hidden="true" />
          <span>Now</span>
        </div>
        <strong>Programmer Analyst</strong>
        <small>Cognizant · since May 2025</small>
      </GlassCard>
    </div>
  )
}
