// AI Lab projects, mirrored from the Alphacentauric AI Lab (alphacentauric.com/experiments).
// Only links that were verified there are listed. Add a project here to show it on the AI Lab tab.

export type LabProject = {
  name: string
  summary: string
  stack: string[]
  image: string
  live?: string
  repo?: string
  /** Short honest label shown on the card, e.g. "Sample data". */
  note?: string
  /** Accent used for the card glow. */
  tint: string
}

const github = 'https://github.com/Gayatri2502'

export const labProjects: LabProject[] = [
  {
    name: 'Research Studio',
    summary:
      'Parallel researcher and analyst agents write cited briefs; a QA agent checks every claim before human approval.',
    stack: ['LangGraph', 'AutoGen', 'LangChain', 'Ollama'],
    image: '/lab/research.jpg',
    live: 'https://multi-agent-research-langgraph-autogen-langchain-ollama.vercel.app/',
    repo: `${github}/multi-agent-research-assistant-langgraph-autogen-langchain-ollama`,
    note: 'Research runs need the local backend',
    tint: '255 72 41',
  },
  {
    name: 'Textbook Assistant',
    summary:
      'PDF textbook RAG with hybrid BM25 + MiniLM retrieval, exact page and line citations, and claim verification.',
    stack: ['LangChain LCEL', 'RAG', 'FastAPI', 'React'],
    image: '/lab/textbook.jpg',
    live: 'https://textbook-assistant-rag-langchain.vercel.app/',
    repo: `${github}/textbook-assistant-rag-langchain`,
    tint: '64 140 255',
  },
  {
    name: 'SolarIQ',
    summary:
      'Replays a 1 MW solar plant day by day with energy flows, battery state of charge and SARIMAX, XGBoost and Holt-Winters forecasts.',
    stack: ['XGBoost', 'SARIMAX', 'Holt-Winters', 'Python'],
    image: '/lab/solariq.jpg',
    live: 'https://alphacentauric-bi.vercel.app/',
    repo: `${github}/solariq-intelligence-using-time-series-forecasting-models`,
    note: 'Concept · sample data',
    tint: '255 176 32',
  },
  {
    name: 'F1 StrategyCast',
    summary:
      'Race replays and side-by-side pit-stop strategy comparison in an interactive demo.',
    stack: ['Strategy modelling', 'Simulation', 'React'],
    image: '/lab/f1-strategycast.jpg',
    live: 'https://f1-strategycast.vercel.app/',
    note: 'Illustrative data',
    tint: '232 36 64',
  },
  {
    name: 'StatLab',
    summary:
      'Learn statistics through business questions: distributions, correlation and the Central Limit Theorem, with editable data and a quiz.',
    stack: ['JavaScript', 'Streamlit', 'Plotly'],
    image: '/lab/statlab.jpg',
    live: 'https://statistics-playground.vercel.app/',
    repo: `${github}/statlab-statistics-playground`,
    tint: '46 196 140',
  },
  {
    name: 'AI Image Studio',
    summary:
      'Local Stable Diffusion workspace with prompt controls, a generation queue, a saved gallery and LoRA training.',
    stack: ['Stable Diffusion', 'Diffusers', 'LoRA'],
    image: '/lab/image-studio.jpg',
    repo: `${github}/ai-image-generator`,
    note: 'Runs locally',
    tint: '160 96 255',
  },
]
