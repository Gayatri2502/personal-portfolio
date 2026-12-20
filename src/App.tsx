import { useState } from 'react'
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Code2,
  Database,
  GitBranch,
  Globe2,
  Mail,
  MapPin,
  Volume2,
  Workflow,
} from 'lucide-react'
import Elias from '@/components/ui/elias-author-hero'
import './App.css'

type Project = {
  name: string
  description: string
  stack: string[]
  repo: string
  image?: string
  live?: string
  status?: 'Pilot' | 'Prototype'
}

const github = 'https://github.com/Gayatri2502'
const raw = 'https://raw.githubusercontent.com/Gayatri2502'

const aiProjects: Project[] = [
  {
    name: 'Research Studio',
    description:
      'Parallel researcher and analyst agents produce cited briefs; a QA agent checks claims, with human approval and 19 automated tests.',
    stack: ['LangGraph', 'AutoGen', 'FastAPI', 'React'],
    repo: `${github}/multi-agent-research-assistant-langgraph-autogen-langchain-ollama`,
    image: `${raw}/multi-agent-research-assistant-langgraph-autogen-langchain-ollama/master/docs/screenshots/research.png`,
  },
  {
    name: 'Textbook Assistant',
    description:
      'PDF textbook RAG with BM25 + MiniLM retrieval, exact page/line citations, claim verification, and 20 backend tests.',
    stack: ['LangChain LCEL', 'Ollama', 'FastAPI', 'React'],
    repo: `${github}/textbook-assistant-rag-langchain`,
    image: `${raw}/textbook-assistant-rag-langchain/master/docs/screenshots/study.png`,
    live: 'https://ai-travel-assistant-lovat.vercel.app',
  },
  {
    name: 'Folio Finance',
    description:
      'GenAI financial-report workflow that extracts source-backed figures from voice and documents, then builds lending reports.',
    stack: ['Next.js', 'Gemini', 'Firebase', 'RAG'],
    repo: `${github}/AI-PRD`,
    image: `${raw}/AI-PRD/main/public/folio-landing.png`,
    live: 'https://folio-finance-red.vercel.app',
  },
  {
    name: 'SolarIQ',
    description:
      'Compared forecasting models on 228,096 telemetry rows; adds inverter anomaly detection and battery-dispatch optimization.',
    stack: ['XGBoost', 'SARIMAX', 'scikit-learn'],
    repo: `${github}/solariq-intelligence-using-time-series-forecasting-models`,
  },
  {
    name: 'AI Image Studio',
    description:
      'Local Stable Diffusion generation with a job queue, saved gallery, and domain LoRA training.',
    stack: ['Stable Diffusion', 'Diffusers', 'LoRA'],
    repo: `${github}/ai-image-generator`,
    image: `${raw}/ai-image-generator/master/screenshot.jpg`,
  },
  {
    name: 'SolarSat AI',
    description:
      'GIS frontend prototype using public APIs and sample data to explore solar-asset risk and floating-solar site screening.',
    stack: ['Leaflet', 'GIS', 'Time series'],
    repo: `${github}/solarsat-ai`,
    image: `${raw}/solarsat-ai/main/screenshot.jpg`,
    status: 'Prototype',
  },
  {
    name: 'AI Voice Receptionist',
    description:
      'Voice-agent appointment workflows with intent detection, calendar integrations, call analytics, and a FastAPI service.',
    stack: ['FastAPI', 'OpenAI', 'Twilio'],
    repo: `${github}/lead-agent`,
  },
  {
    name: 'Solar Sales Desk · Arka',
    description:
      'Vapi requirements assistant for a solar sales workflow; it prepares details for staff review, while live calls and messaging remain disabled in the pilot.',
    stack: ['Vapi', 'React', 'TypeScript'],
    repo: `${github}/solar-sales-desk`,
    status: 'Pilot',
  },
  {
    name: 'Telecom Churn Analytics',
    description:
      'Reusable customer-retention analysis with validated CSV input, benchmark tables, and ten charts.',
    stack: ['Python', 'Pandas', 'Jupyter'],
    repo: `${github}/telecom-churn-business-analytics-dashboard`,
  },
  {
    name: 'Hand Gesture Recognition',
    description:
      'Real-time webcam gesture classification using hand tracking and a trained image model.',
    stack: ['OpenCV', 'cvzone', 'TensorFlow'],
    repo: `${github}/Hand-Gesture-Recognition-System`,
  },
  {
    name: 'Data Extraction & NLP',
    description:
      'Article extraction and text analysis for sentiment, readability, and structured report output.',
    stack: ['Python', 'NLTK', 'Pandas'],
    repo: `${github}/Data-Extraction-NLP`,
  },
  {
    name: 'VDR Market Analysis',
    description:
      'Time-series forecasting study of virtual data room market growth.',
    stack: ['SARIMA', 'ARIMA', 'Prophet'],
    repo: `${github}/VDR-Market-Analysis`,
  },
]

const fullStackProjects: Project[] = [
  {
    name: 'Folio Finance',
    description:
      'Business-lending workspace for report generation, document extraction, durable jobs, and exports.',
    stack: ['Next.js', 'Firebase', 'TypeScript'],
    repo: `${github}/AI-PRD`,
    image: `${raw}/AI-PRD/main/public/folio-landing.png`,
    live: 'https://folio-finance-red.vercel.app',
  },
  {
    name: 'PhysioFlow Clinic',
    description:
      'Clinic management system with role-enforced access, Google sign-in, and private patient records.',
    stack: ['Next.js', 'Firebase', 'Firestore'],
    repo: `${github}/physioflow-clinic`,
  },
  {
    name: 'Studio Workspace',
    description:
      'Freelancer dashboard for clients, projects, invoices, expenses, time entries, and reports.',
    stack: ['React', 'Vite', 'Firebase'],
    repo: `${github}/Alphacentauric-Studio-House`,
    image: `${raw}/Alphacentauric-Studio-House/main/dashboard.jpg`,
    live: 'https://gateway-amber-six.vercel.app',
  },
  {
    name: 'Moonlight Café',
    description:
      'Interactive dining concept with a rotating menu, kaiten belt, and local table-booking preview.',
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    repo: `${github}/MOONLIGHT-CAFE-RESERVATIONS`,
    image: `${raw}/MOONLIGHT-CAFE-RESERVATIONS/main/public/images/conveyor-1.webp`,
    live: 'https://moonlight-cafe-reservations.vercel.app',
  },
  {
    name: 'StatLab',
    description:
      'Interactive statistics lessons delivered as a browser dashboard and a Python learning app.',
    stack: ['JavaScript', 'Streamlit', 'Plotly'],
    repo: `${github}/statlab-statistics-playground`,
    image: `${raw}/statlab-statistics-playground/main/assets/statlab-dashboard.png`,
    live: 'https://statistics-playground.vercel.app',
  },
  {
    name: 'Global Trade Intelligence',
    description:
      'Import/export operations dashboard with spreadsheet sync, audit storage, and scheduled research.',
    stack: ['Python', 'Supabase', 'Google Sheets'],
    repo: `${github}/global-trade-intelligence`,
  },
  {
    name: 'Alphacentauric',
    description:
      'Official company website built with a TypeScript-based frontend.',
    stack: ['TypeScript', 'Web'],
    repo: `${github}/Alphacentauric`,
    live: 'https://alphacentauric.com/',
  },
  {
    name: 'Textbook Assistant',
    description:
      'Full-stack study tool: local-model answers, searchable PDFs, verified citations, and saved evaluations.',
    stack: ['TypeScript', 'LangChain', 'Ollama'],
    repo: `${github}/textbook-assistant-rag-langchain`,
    image: `${raw}/textbook-assistant-rag-langchain/master/docs/screenshots/playground-compare.png`,
    live: 'https://ai-travel-assistant-lovat.vercel.app',
  },
]

const tabs = [
  { id: 'overview', label: 'Overview', icon: Globe2 },
  { id: 'ai', label: 'AI / ML', icon: BrainCircuit },
  { id: 'fullstack', label: 'Full stack', icon: Code2 },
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

const credentials = [
  'AWS Certified Generative AI Developer – Professional',
  'Google Professional ML Engineer',
  'Claude Certified Architect',
]

const professionalHighlights = [
  'Programmer Analyst at Cognizant, Hyderabad · May 2025–Present',
  '100+ automated test cases and CI/CD pipelines across 6+ platforms',
  'Regression, end-to-end, and performance testing for the Duck Creek R2 AMI rollout',
  'B.Tech, Computer Science & Engineering (AI and Machine Learning) · Shivaji University · 2020–2024',
  'Winner, National-Level AI/ML Presentation Competition · Walchand College of Engineering · 2023',
]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <article className={`project-card ${open ? 'is-open' : ''}`}>
      <div className="project-cover">
        {project.image ? (
          <img
            src={project.image}
            alt={`${project.name} project screenshot`}
            loading="lazy"
          />
        ) : (
          <div className="cover-placeholder" aria-hidden="true">
            <Code2 size={26} strokeWidth={1.4} />
            <span>{String(index + 1).padStart(2, '0')}</span>
          </div>
        )}
        <div className="cover-shade" />
        <div className="cover-heading">
          <div>
            <span className="cover-serial">PROJECT {String(index + 1).padStart(2, '0')}</span>
            <h3>{project.name}</h3>
          </div>
          <button
            type="button"
            className="project-toggle"
            aria-expanded={open}
            aria-label={`${open ? 'Close' : 'Open'} ${project.name} details`}
            onClick={() => setOpen((value) => !value)}
          >
            <ArrowUpRight size={17} />
          </button>
        </div>
        <div className="cover-stack">
          {project.stack.slice(0, 3).map((item) => <span key={item}>{item}</span>)}
        </div>
        {project.status && <span className="status-tag">{project.status}</span>}
      </div>
      <div className="project-copy">
        <div className="project-heading">
          <h3>{project.name}</h3>
          <div className="project-heading-actions">
            <span className="project-number">{String(index + 1).padStart(2, '0')}</span>
            <button
              type="button"
              aria-label={`Close ${project.name} details`}
              onClick={(event) => {
                setOpen(false)
                event.currentTarget.blur()
              }}
            >
              <ArrowDownRight size={14} />
            </button>
          </div>
        </div>
        <p>{project.description}</p>
        <div className="project-footer">
          <div className="project-stack" aria-label="Technologies">
            {project.stack.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <div className="project-links">
            <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} source on GitHub`}>
              <GitBranch size={15} />
            </a>
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" aria-label={`${project.name} live website`}>
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}

function VoiceIntroduction({ className = '' }: { className?: string }) {
  return (
    <section className={`voice-introduction ${className}`} aria-label="Voice introduction">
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
  const activeIndex = tabs.findIndex((tab) => tab.id === activeTab)
  const projects = activeTab === 'ai' ? aiProjects : fullStackProjects
  const pageSize = 4
  const pageCount = Math.ceil(projects.length / pageSize)
  const visibleProjects = projects.slice(
    projectPage * pageSize,
    projectPage * pageSize + pageSize,
  )

  function selectTab(tab: TabId) {
    setActiveTab(tab)
    setProjectPage(0)
  }

  function moveProjectPage(direction: -1 | 1) {
    setProjectPage((page) => (page + direction + pageCount) % pageCount)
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
          {tabs.map(({ id, label, icon: Icon }, index) => (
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
              <span>{label}</span>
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
          <a href="mailto:gsamal.hireme@gmail.com" className="top-contact">
            <span>Let’s talk</span>
            <ArrowUpRight size={15} />
          </a>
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

          {(activeTab === 'ai' || activeTab === 'fullstack') && (
            <div className="projects-view">
              <div className="section-heading">
                <div>
                  <p className="eyebrow"><span className="eyebrow-mark" /> Selected work</p>
                  <h1>{activeTab === 'ai' ? 'Applied AI & ML' : 'Full-stack products'}</h1>
                  <p className="section-description">
                    {activeTab === 'ai'
                      ? 'Generative AI, retrieval, agentic workflows, forecasting, and applied ML.'
                      : 'Product interfaces and software systems built across the stack.'}
                  </p>
                </div>
                <div className="page-controls" aria-label="Project pages">
                  <span className="page-count">
                    {String(projectPage + 1).padStart(2, '0')}
                    <i>/</i>
                    {String(pageCount).padStart(2, '0')}
                  </span>
                  <button type="button" onClick={() => moveProjectPage(-1)} aria-label="Previous projects">
                    <ArrowLeft size={17} />
                  </button>
                  <button type="button" onClick={() => moveProjectPage(1)} aria-label="Next projects">
                    <ArrowRight size={17} />
                  </button>
                </div>
              </div>
              <div className="project-grid">
                {visibleProjects.map((project, index) => (
                  <ProjectCard
                    key={project.name}
                    project={project}
                    index={projectPage * pageSize + index}
                  />
                ))}
              </div>
              <div className="project-pagination" aria-live="polite">
                {projects.length} public projects
                <span>{String((projectPage * pageSize) + 1).padStart(2, '0')}–{String(Math.min((projectPage + 1) * pageSize, projects.length)).padStart(2, '0')}</span>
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
                    {credentials.map((credential) => <span key={credential}>{credential}</span>)}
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
