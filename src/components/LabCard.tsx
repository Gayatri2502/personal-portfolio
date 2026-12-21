import { ArrowUpRight, GitBranch, Play } from 'lucide-react'
import type { LabProject } from '../data/lab'
import { GlassCard } from './GlassCard'

export function LabCard({ project, index }: { project: LabProject; index: number }) {
  return (
    <GlassCard as="article" className="lab-card" tint={project.tint}>
      <div className="lab-card-media">
        <img src={project.image} alt={`${project.name} screenshot`} loading="lazy" decoding="async" />
        <span className="lab-card-index glass">{String(index + 1).padStart(2, '0')}</span>
        {project.live && (
          <span className="lab-card-live glass">
            <i aria-hidden="true" /> Live
          </span>
        )}
        {project.note && <span className="lab-card-note glass">{project.note}</span>}
      </div>
      <div className="lab-card-body">
        <h3>{project.name}</h3>
        <p>{project.summary}</p>
        <ul className="lab-card-stack" aria-label="Technologies">
          {project.stack.map((item) => <li key={item}>{item}</li>)}
        </ul>
        <div className="lab-card-actions">
          {project.live && (
            <a className="glass-button is-primary" href={project.live} target="_blank" rel="noreferrer">
              <Play size={13} /> Live demo
            </a>
          )}
          {project.repo && (
            <a className="glass-button" href={project.repo} target="_blank" rel="noreferrer">
              <GitBranch size={13} /> Code <ArrowUpRight size={12} />
            </a>
          )}
        </div>
      </div>
    </GlassCard>
  )
}
