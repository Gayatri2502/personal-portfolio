import { useState, type CSSProperties } from 'react'
import {
  ArrowDownRight,
  Award,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  FlaskConical,
  GitBranch,
  Globe2,
  Mail,
  MapPin,
  Volume2,
  Workflow,
} from 'lucide-react'
import Elias from '@/components/ui/elias-author-hero'
import { CertificationCard } from './components/CertificationCard'
import { HeroGlassDock } from './components/HeroGlassDock'
import { LabCard } from './components/LabCard'
import { ThemeToggle } from './components/ThemeToggle'
import { useMediaQuery } from './components/useMediaQuery'
import { useTheme } from './components/useTheme'
import { certifications, linkedInCertifications } from './data/certifications'
import { labProjects } from './data/lab'
import './App.css'
import './glass.css'

const github = 'https://github.com/Gayatri2502'

const tabs = [
  { id: 'overview', label: 'Overview', icon: Globe2 },
  { id: 'lab', label: 'AI Lab', icon: FlaskConical },
  { id: 'certifications', label: 'Certifications', short: 'Certs', icon: Award },
  { id: 'skills', label: 'Skills', icon: Workflow },
  { id: 'about', label: 'About', icon: BriefcaseBusiness },
  { id: 'contact', label: 'Contact', icon: Mail },
] as const

type TabId = (typeof tabs)[number]['id']

const skillGroups = [
  {
    title: 'Generative AI & agents',
    icon: BrainCircuit,
    skills: [
      'LLMs',
      'RAG',
      'Embeddings',
      'Vector databases',
      'Semantic search',
      'Hybrid search · BM25 / RRF',
      'LangGraph',
      'AutoGen',
      'LangChain',
      'LlamaIndex',
      'Multi-agent systems',
      'Tool use',
      'Prompt engineering',
      'Guardrails',
      'LLM evaluation',
      'OpenAI',
      'Claude',
      'Gemini',
      'Ollama',
    ],
  },
  {
    title: 'Machine learning',
    icon: Workflow,
    skills: [
      'Deep learning',
      'PyTorch',
      'Transformers',
      'NLP',
      'scikit-learn',
      'XGBoost',
      'Random Forest',
      'Isolation Forest',
      'ARIMA / SARIMAX',
      'Holt-Winters',
      'LSTM',
      'LoRA / QLoRA',
      'Statistical analysis',
      'Pandas',
      'NumPy',
    ],
  },
  {
    title: 'Full stack & data',
    icon: Code2,
    skills: [
      'Python',
      'Java',
      'SQL',
      'JavaScript',
      'TypeScript',
      'FastAPI',
      'Flask',
      'REST APIs',
      'React',
      'Next.js',
      'Streamlit',
      'PostgreSQL',
      'SQLite',
      'Supabase',
      'Firebase',
      'Data pipelines',
    ],
  },
  {
    title: 'Cloud, delivery & testing',
    icon: Database,
    skills: [
      'AWS Bedrock',
      'SageMaker',
      'Lambda',
      'S3',
      'API Gateway',
      'Glue',
      'CloudWatch',
      'Docker',
      'GitHub Actions',
      'CI/CD',
      'Vercel',
      'pytest',
      'Unit testing',
      'Integration testing',
    ],
  },
]


const professionalHighlights = [
  'Programmer Analyst at Cognizant, Hyderabad · May 2025–Present',
  '100+ automated test cases and CI/CD pipelines across 6+ platforms',
  'Regression, end-to-end, and performance testing for the Duck Creek R2 AMI rollout',
  'B.Tech, Computer Science & Engineering (AI and Machine Learning) · Shivaji University · 2020–2024',
  'Winner, National-Level AI/ML Presentation Competition · Walchand College of Engineering · 2023',
]

function VoiceIntroduction({ className = '' }: { className?: string }) {
  return (
    <section className={`voice-introduction glass ${className}`} aria-label="Voice introduction">
      <div className="voice-introduction-heading">
        <Volume2 size={16} aria-hidden="true" />
        <div>
          <span>VOICE INTRODUCTION</span>
          <strong>Hear me introduce myself</strong>
        </div>
      </div>
      <audio controls preload="metadata" aria-label="Listen to Gayatri's introduction">
        <source src="/gayatri-introduction.mp3" type="audio/mpeg" />
        Your browser does not support audio playback.
      </audio>
    </section>
  )
}

function App() {
  const [activeTab, setActiveTab] = useState<TabId>('overview')
  const [projectPage, setProjectPage] = useState(0)
  const { theme, toggle: toggleTheme } = useTheme()
  const isWide = useMediaQuery('(min-width: 1051px)')
  const isPhone = useMediaQuery('(max-width: 640px)')
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab)
  const pageSize = isWide ? 3 : isPhone ? 1 : 2
  const pageCount = Math.ceil(labProjects.length / pageSize)
  const currentPage = Math.min(projectPage, pageCount - 1)
  const visibleProjects = labProjects.slice(currentPage * pageSize, currentPage * pageSize + pageSize)

  function selectTab(tab: TabId) {
    setActiveTab(tab)
    setProjectPage(0)
  }

  function moveProjectPage(direction: -1 | 1) {
    setProjectPage((currentPage + direction + pageCount) % pageCount)
  }

  return (
    <div className="app-shell">
      <header className="site-header">
        <a className="identity" href="#overview" onClick={() => selectTab('overview')}>
          <span>
            <strong>Alphacentauric</strong>
            <small>AI Engineer · Generative AI</small>
          </span>
        </a>

        <nav className="tab-list" aria-label="Portfolio sections" role="tablist">
          {tabs.map(({ id, label, icon: Icon, ...rest }, index) => (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={activeTab === id}
              aria-controls="portfolio-panel"
              className={`tab-button ${activeTab === id ? 'is-active' : ''}`}
              onClick={() => selectTab(id)}
            >
              <span className="tab-index">{String(index + 1).padStart(2, '0')}</span>
              <Icon size={17} strokeWidth={1.7} />
              <span className={'short' in rest ? 'tab-label-long' : undefined}>{label}</span>
              {'short' in rest && <span className="tab-label-short">{rest.short}</span>}
              {activeTab === id && <ArrowDownRight className="tab-current" size={16} />}
            </button>
          ))}
        </nav>

        <p className="availability"><span /> AI Engineer · Pune, India</p>
      </header>

      <main className="main-panel">
        <header className="topline">
          <div className="breadcrumb">
            <span>GAYATRI SAMAL</span>
            <span className="breadcrumb-divider">/</span>
            <span>{tabs[activeIndex].label.toUpperCase()}</span>
          </div>
          <div className="topline-actions">
            <ThemeToggle theme={theme} onToggle={toggleTheme} />
            <a href="mailto:gsamal.hireme@gmail.com" className="top-contact">
              <span>Let’s talk</span>
              <ArrowUpRight size={15} />
            </a>
          </div>
        </header>

        <section
          id="portfolio-panel"
          role="tabpanel"
          aria-label={`${tabs[activeIndex].label} section`}
          className="content-panel"
          key={activeTab}
        >
          {activeTab === 'overview' && (
            <div className="overview-composition">
              <Elias
                className="portfolio-hero"
                brand={{ name: 'Gayatri Samal', href: '#overview' }}
                navLinks={{ left: [], right: [] }}
                navStatus={{ label: 'AI Engineer', detail: 'Pune, India' }}
                navCta={{ label: 'Let’s talk', href: 'mailto:gsamal.hireme@gmail.com' }}
                name={{ first: 'Gayatri', last: 'Samal' }}
                intro={{
                  roles: ['AI Engineer', 'Machine Learning', 'Generative AI'],
                  headline: ['Practical AI', 'for real-world needs.'],
                  description:
                    'I build reliable AI products with RAG, multi-agent workflows, and full-stack engineering.',
                }}
                portrait={{
                  src: '/avatar.png',
                  width: 768,
                  height: 768,
                  alt: 'Gayatri Samal, AI engineer',
                }}
                socialLinks={[
                  { label: 'GitHub', href: github },
                  { label: 'LinkedIn', href: 'https://linkedin.com/in/alphacentauric' },
                  { label: 'Email', href: 'mailto:gsamal.hireme@gmail.com' },
                ]}
                splash={{
                  drawAt: 0,
                  drawDuration: 0.2,
                  floodAt: 0.1,
                  floodDuration: 0.25,
                  openAt: 0,
                  openDuration: 0.3,
                  fontTimeout: 0.25,
                }}
              />
              <VoiceIntroduction className="desktop-voice-introduction" />
              <HeroGlassDock
                onOpenLab={() => selectTab('lab')}
                onOpenCertifications={() => selectTab('certifications')}
              />
              <section className="mobile-overview" aria-label="Introduction">
                <div className="mobile-introduction">
                  <div className="mobile-introduction-heading">
                    <div>
                      <p className="eyebrow"><span className="eyebrow-mark" /> AI Engineer · Generative AI</p>
                      <h1>Hi, I’m Gayatri.</h1>
                    </div>
                    <img src="/avatar.png" alt="Gayatri Samal" />
                  </div>
                  <p className="mobile-introduction-copy">
                    I’m an AI Engineer with 1.5+ years of software engineering experience at
                    Cognizant. I build practical Generative AI products—from RAG and multi-agent
                    workflows to full-stack applications—with a focus on reliable, useful experiences.
                  </p>
                  <p className="mobile-studio-note">
                    Alongside my engineering work, I’m building Alpha Centauri Studio—a community
                    to explore AI and build together.
                  </p>
                </div>
                <section className="mobile-highlights" aria-label="Areas of work">
                  <span className="mobile-highlights-label">WHAT I BUILD</span>
                  <ul>
                    <li><strong>Generative AI</strong><span>RAG · LLM applications</span></li>
                    <li><strong>Agentic systems</strong><span>Research · verification</span></li>
                    <li><strong>Applied ML</strong><span>Forecasting · full-stack</span></li>
                  </ul>
                </section>
                <VoiceIntroduction className="mobile-voice-introduction" />
                <nav className="mobile-profile-links" aria-label="Profile links">
                  <a href={github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={14} /></a>
                  <a href="https://linkedin.com/in/alphacentauric" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={14} /></a>
                  <a href="mailto:gsamal.hireme@gmail.com">Email <ArrowUpRight size={14} /></a>
                </nav>
              </section>
            </div>
          )}

          {activeTab === 'lab' && (
            <div className="lab-view">
              <div className="glass-backdrop" aria-hidden="true"><i /><i /><i /></div>
              <div className="section-heading">
                <div>
                  <p className="eyebrow"><span className="eyebrow-mark" /> Alphacentauric AI Lab</p>
                  <h1>AI Lab</h1>
                  <p className="section-description">
                    Experiments in agents, retrieval, forecasting and generative models. Most run live in the browser.
                  </p>
                </div>
                <div className="page-controls" aria-label="Project pages">
                  <span className="page-count">
                    {String(currentPage + 1).padStart(2, '0')}
                    <i>/</i>
                    {String(pageCount).padStart(2, '0')}
                  </span>
                  <button type="button" className="glass" onClick={() => moveProjectPage(-1)} aria-label="Previous projects">
                    <ArrowLeft size={17} />
                  </button>
                  <button type="button" className="glass" onClick={() => moveProjectPage(1)} aria-label="Next projects">
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
              <div className="lab-grid" style={{ '--cols': pageSize } as CSSProperties}>
                {visibleProjects.map((project, index) => (
                  <LabCard key={project.name} project={project} index={currentPage * pageSize + index} />
                ))}
              </div>
              <div className="project-pagination" aria-live="polite">
                {labProjects.length} lab projects
                <span>
                  {String(currentPage * pageSize + 1).padStart(2, '0')}–
                  {String(Math.min((currentPage + 1) * pageSize, labProjects.length)).padStart(2, '0')}
                </span>
              </div>
            </div>
          )}

          {activeTab === 'certifications' && (
            <div className="certs-view">
              <div className="glass-backdrop is-certs" aria-hidden="true"><i /><i /><i /></div>
              <div className="section-heading">
                <div>
                  <p className="eyebrow"><span className="eyebrow-mark" /> Licenses &amp; certifications</p>
                  <h1>Certified to build.</h1>
                  <p className="section-description">
                    {certifications.length} credentials from OpenAI, AWS, Anthropic, Google and more, as listed on my LinkedIn profile.
                  </p>
                </div>
                <a className="glass-button" href={linkedInCertifications} target="_blank" rel="noreferrer">
                  All on LinkedIn <ArrowUpRight size={13} />
                </a>
              </div>
              <div className="cert-grid">
                {certifications.map((cert) => <CertificationCard key={cert.name} cert={cert} />)}
              </div>
            </div>
          )}

          {activeTab === 'skills' && (
            <div className="skills-view">
              <div className="section-heading">
                <div>
                  <p className="eyebrow"><span className="eyebrow-mark" /> Technical toolkit</p>
                  <h1>Tools I work with.</h1>
                  <p className="section-description">GenAI, RAG, ML, and full-stack skills from my resume and project work.</p>
                </div>
                <span className="skills-glyph"><Database size={26} /></span>
              </div>
              <div className="skill-grid">
                {skillGroups.map(({ title, icon: Icon, skills }, index) => (
                  <section className="skill-card" key={title}>
                    <div className="skill-card-heading">
                      <span className="skill-index">0{index + 1}</span>
                      <Icon size={18} />
                      <h2>{title}</h2>
                    </div>
                    <div className="skill-list">
                      {skills.map((skill) => <span key={skill}>{skill}</span>)}
                    </div>
                  </section>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'about' && (
            <div className="about-view">
              <div className="about-heading">
                <p className="eyebrow"><span className="eyebrow-mark" /> About</p>
                <h1>AI engineering,<br />end to end.</h1>
              </div>
              <div className="about-content">
                <div className="about-avatar">
                  <img src="/avatar.png" alt="Gayatri Samal, AI engineer" />
                  <span>GAYATRI / INDIA</span>
                </div>
                <div className="about-text">
                  <p className="about-lead">
                    AI Engineer with 1.5+ years of software engineering experience at Cognizant.
                  </p>
                  <p>
                    I take Generative AI applications from prototype to deployment, with
                    grounded retrieval, agent workflows, source verification, evaluation,
                    and full-stack product engineering.
                  </p>
                  <ul className="resume-highlights">
                    {professionalHighlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                  </ul>
                  <div className="credential-list">
                    <strong>Certifications</strong>
                    {certifications.filter((cert) => cert.featured).map((cert) => <span key={cert.name}>{cert.name}</span>)}
                  </div>
                  <div className="about-facts">
                    <span><MapPin size={15} /> Pune, Maharashtra, India</span>
                    <a href={github} target="_blank" rel="noreferrer"><GitBranch size={15} /> GitHub profile <ArrowUpRight size={13} /></a>
                    <a href="https://linkedin.com/in/alphacentauric" target="_blank" rel="noreferrer"><Globe2 size={15} /> LinkedIn <ArrowUpRight size={13} /></a>
                  </div>
                </div>
              </div>
              <div className="about-folio">05</div>
            </div>
          )}

          {activeTab === 'contact' && (
            <div className="contact-view">
              <div className="contact-copy">
                <p className="eyebrow"><span className="eyebrow-mark" /> Contact</p>
                <h1>Let’s build<br />something <em>useful.</em></h1>
                <p className="hero-description">
                  Interested in software engineering, applied AI, or full-stack product work?
                  I’d be glad to hear about the role and the problems your team is solving.
                </p>
                <a className="primary-button contact-cta" href="mailto:gsamal.hireme@gmail.com">
                  <Mail size={17} /> gsamal.hireme@gmail.com <ArrowUpRight size={16} />
                </a>
              </div>
              <div className="contact-links">
                <a href={github} target="_blank" rel="noreferrer">
                  <span><GitBranch size={21} /> GitHub</span>
                  <span>Gayatri2502 <ArrowUpRight size={16} /></span>
                </a>
                <a href="https://linkedin.com/in/alphacentauric" target="_blank" rel="noreferrer">
                  <span><Globe2 size={21} /> LinkedIn</span>
                  <span>alphacentauric <ArrowUpRight size={16} /></span>
                </a>
                <a href="mailto:gsamal.hireme@gmail.com">
                  <span><Mail size={21} /> Email</span>
                  <span>gsamal.hireme@gmail.com <ArrowUpRight size={16} /></span>
                </a>
                <div className="contact-folio">06</div>
              </div>
            </div>
          )}
        </section>

        <footer className="main-footer">
          <span>GAYATRI SAMAL <i>·</i> AI ENGINEER</span>
          <span className="footer-center">GENERATIVE AI <i>×</i> MACHINE LEARNING</span>
          <span className="footer-folio">{String(activeIndex + 1).padStart(2, '0')} <i>/</i> 06</span>
        </footer>
      </main>
    </div>
  )
}

export default App
