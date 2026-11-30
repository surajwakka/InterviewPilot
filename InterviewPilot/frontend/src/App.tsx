import { useEffect, useMemo, useState } from 'react'
import type React from 'react'
import {
  Activity, ArrowUpRight, BookOpen, BriefcaseBusiness, BrainCircuit, Building2, CheckCircle2,
  ChevronRight, CircleHelp, Code2, FileText, Gauge, GraduationCap, LayoutDashboard, Menu,
  Network, Search, Settings, ShieldCheck, Sparkles, Target, UploadCloud, X
} from 'lucide-react'
import { getJson, uploadResume } from './api'

type Topic = { id: string; name: string; description: string; priority: string }
type Question = { id: string; question: string; topic: string; difficulty: string; sourceType: string }
type Task = { order: number; title: string; category: string; description: string; estimatedDays: number }
type Roadmap = { title: string; durationDays: number; tasks: Task[] }

const nav = [
  { label: 'Overview', icon: LayoutDashboard },
  { label: 'My roadmap', icon: Target },
  { label: 'Resume analysis', icon: FileText },
  { label: 'DSA practice', icon: Code2 },
  { label: 'Technical topics', icon: BookOpen },
  { label: 'Company interviews', icon: Building2 },
  { label: 'System design', icon: Network },
  { label: 'Mock interviews', icon: BrainCircuit },
]
const fallbackTopics: Topic[] = [
  { id: 'dsa', name: 'Data Structures & Algorithms', description: 'Patterns, problem solving and complexity', priority: 'HIGH' },
  { id: 'java', name: 'Core Java', description: 'OOP, collections, JVM and concurrency', priority: 'HIGH' },
  { id: 'spring', name: 'Spring Boot', description: 'REST, JPA, security and microservices', priority: 'HIGH' },
  { id: 'sql', name: 'SQL & Databases', description: 'Queries, indexing and transactions', priority: 'HIGH' },
  { id: 'networks', name: 'Computer Networks', description: 'OSI, TCP/IP, HTTP and TLS', priority: 'MEDIUM' },
  { id: 'os', name: 'Operating Systems', description: 'Processes, threads and memory', priority: 'MEDIUM' },
]
const fallbackQuestions: Question[] = [
  { id: '1', question: 'How does HashMap work internally in Java?', topic: 'Java', difficulty: 'MEDIUM', sourceType: 'CURATED_STARTER' },
  { id: '2', question: 'Explain dependency injection and the Spring IoC container.', topic: 'Spring Boot', difficulty: 'MEDIUM', sourceType: 'CURATED_STARTER' },
  { id: '3', question: 'What is the difference between clustered and non-clustered indexes?', topic: 'SQL', difficulty: 'MEDIUM', sourceType: 'CURATED_STARTER' },
  { id: '4', question: 'Explain the TCP three-way handshake.', topic: 'Computer Networks', difficulty: 'EASY', sourceType: 'CURATED_STARTER' },
]

export default function App() {
  const [active, setActive] = useState('Overview')
  const [topics, setTopics] = useState<Topic[]>(fallbackTopics)
  const [questions, setQuestions] = useState<Question[]>(fallbackQuestions)
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null)
  const [health, setHealth] = useState('Checking API')
  const [search, setSearch] = useState('')
  const [uploading, setUploading] = useState(false)
  const [uploadMessage, setUploadMessage] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    getJson<{ status: string }>('/api/health').then(x => setHealth(x.status)).catch(() => setHealth('Offline'))
    getJson<Topic[]>('/api/topics').then(setTopics).catch(() => undefined)
    getJson<Question[]>('/api/questions').then(setQuestions).catch(() => undefined)
    getJson<Roadmap>('/api/roadmap').then(setRoadmap).catch(() => undefined)
  }, [])

  const filteredQuestions = useMemo(() => questions.filter(q =>
    `${q.question} ${q.topic}`.toLowerCase().includes(search.toLowerCase())), [questions, search])

  async function handleFile(file?: File) {
    if (!file) return
    setUploading(true); setUploadMessage('')
    try {
      const result = await uploadResume(file)
      setUploadMessage(`${result.originalFilename} uploaded successfully. Resume analysis is coming in Phase 2.`)
    } catch (error) {
      setUploadMessage(error instanceof Error ? error.message : 'Upload failed')
    } finally { setUploading(false) }
  }

  const isOverview = active === 'Overview'
  return <div className="app-shell">
    <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
      <div className="brand"><div className="brand-mark"><Sparkles size={19}/></div><div><b>InterviewPilot</b><span>CAREER SWITCH, ENGINEERED</span></div><button className="mobile-close" onClick={() => setMobileOpen(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(item => <button key={item.label} className={`nav-item ${active === item.label ? 'active' : ''}`} onClick={() => { setActive(item.label); setMobileOpen(false) }}><item.icon size={17}/><span>{item.label}</span>{item.label === 'Company interviews' && <span className="nav-new">NEW</span>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="upgrade-card"><div className="upgrade-icon"><GraduationCap size={18}/></div><b>Your next move starts here</b><p>Build consistent habits. Turn preparation into confidence.</p><button onClick={() => setActive('My roadmap')}>View roadmap <ArrowUpRight size={14}/></button></div><button className="nav-item"><Settings size={17}/>Settings</button><div className="profile"><div className="avatar">SV</div><div><b>Candidate workspace</b><span>Personal account</span></div><ChevronRight size={16}/></div></div>
    </aside>

    <main className="main">
      <header className="topbar"><button className="menu-button" onClick={() => setMobileOpen(true)}><Menu/></button><div className="breadcrumb">Workspace <ChevronRight size={14}/> <b>{active}</b></div><div className="top-actions"><div className={`api-status ${health === 'UP' ? 'online' : ''}`}><span/>API {health}</div><button className="icon-button"><CircleHelp size={18}/></button><div className="avatar small">SV</div></div></header>
      <div className="content">
        <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={14}/> YOUR PERSONAL INTERVIEW WORKSPACE</div><h1>{isOverview ? 'Prepare with a plan.' : active}</h1><p>{isOverview ? 'A focused path from your current skills to your next opportunity.' : 'Build confidence one concept, question and practice session at a time.'}</p></div><button className="primary-button" onClick={() => setActive('Resume analysis')}><UploadCloud size={17}/> Upload resume</button></div>

        {isOverview && <>
          <section className="hero-card"><div className="hero-copy"><div className="hero-kicker"><span className="spark-dot"/> YOUR NEXT CHAPTER</div><h2>Make your next<br/><em>career move</em> count.</h2><p>Start with your resume. Get a preparation roadmap that connects what you know with what your target role expects.</p><button className="hero-button" onClick={() => setActive('Resume analysis')}>Personalise my preparation <ChevronRight size={16}/></button></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="orbit-core"><BrainCircuit size={45}/></div><div className="float-card float-top"><CheckCircle2 size={16}/> Skills mapped</div><div className="float-card float-bottom"><Target size={16}/> Goal: job-ready</div></div></section>

          <div className="section-heading"><div><h3>Your preparation snapshot</h3><p>Your baseline workspace is ready. Personalise it with your resume.</p></div><span className="muted-tag">STARTER VIEW</span></div>
          <div className="stats-grid"><Stat icon={<Gauge/>} label="Readiness score" value="—" note="Complete an assessment" tone="purple"/><Stat icon={<BookOpen/>} label="Topics available" value={String(topics.length)} note="Across core interview areas" tone="blue"/><Stat icon={<Code2/>} label="Practice questions" value={String(questions.length)} note="Starter question bank" tone="green"/><Stat icon={<Activity/>} label="Study streak" value="0 days" note="Your journey starts today" tone="orange"/></div>

          <div className="dashboard-grid"><section className="panel roadmap-panel"><div className="panel-heading"><div><h3>{roadmap?.title ?? 'Your preparation roadmap'}</h3><p>{roadmap ? `${roadmap.durationDays}-day starter plan` : 'A structured path, tailored to your target role'}</p></div><button className="text-button" onClick={() => setActive('My roadmap')}>View all <ArrowUpRight size={15}/></button></div><div className="roadmap-list">{(roadmap?.tasks ?? []).slice(0, 5).map((task, i) => <div className="roadmap-row" key={task.order}><div className={`step-number ${i === 0 ? 'current' : ''}`}>{String(task.order).padStart(2, '0')}</div><div className="roadmap-task"><b>{task.title}</b><span>{task.description}</span></div><span className="duration">{task.estimatedDays} days</span></div>)}</div></section>
            <section className="panel focus-panel"><div className="panel-heading"><div><h3>Build your foundation</h3><p>Start with the essentials</p></div><div className="panel-icon"><Target size={18}/></div></div><div className="focus-list">{topics.slice(0, 5).map(t => <button className="focus-item" key={t.id} onClick={() => setActive('Technical topics')}><span className="focus-dot"/><span>{t.name}</span><ChevronRight size={15}/></button>)}</div><button className="secondary-button full" onClick={() => setActive('Technical topics')}>Explore all topics <ArrowUpRight size={15}/></button></section></div>

          <section className="panel question-panel"><div className="panel-heading"><div><h3>Interview questions to know</h3><p>A quick look at your starter question bank</p></div><button className="text-button" onClick={() => setActive('Technical topics')}>Explore questions <ArrowUpRight size={15}/></button></div><div className="question-list">{questions.slice(0, 3).map(q => <div className="question-row" key={q.id}><div className="question-symbol"><Code2 size={16}/></div><div className="question-text"><b>{q.question}</b><span>{q.topic}</span></div><span className={`difficulty ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span></div>)}</div></section>
        </>}

        {active === 'Resume analysis' && <section className="panel upload-panel"><div className="upload-illustration"><FileText size={30}/></div><h2>Start with your resume</h2><p>Upload a PDF, DOCX or TXT resume (up to 10 MB). The foundation currently stores the file; skill extraction and AI analysis are part of Phase 2.</p><label className="dropzone"><input type="file" accept=".pdf,.docx,.txt" onChange={e => handleFile(e.target.files?.[0])}/><UploadCloud size={26}/><b>{uploading ? 'Uploading…' : 'Choose a resume or drop it here'}</b><span>PDF, DOCX or TXT · Maximum 10 MB</span></label>{uploadMessage && <div className="notice">{uploadMessage}</div>}</section>}

        {active === 'My roadmap' && <section className="panel"><div className="panel-heading"><div><h3>{roadmap?.title ?? 'Starter roadmap'}</h3><p>Use this as a baseline; resume-driven adaptation arrives in Phase 2.</p></div><span className="muted-tag">60 DAYS</span></div>{(roadmap?.tasks ?? []).map(t => <div className="roadmap-row expanded" key={t.order}><div className="step-number">{String(t.order).padStart(2, '0')}</div><div className="roadmap-task"><b>{t.title}</b><span>{t.description}</span></div><span className="duration">{t.estimatedDays} days</span></div>)}</section>}

        {active === 'Technical topics' && <section className="panel"><div className="panel-heading"><div><h3>Technical preparation library</h3><p>Core topics across software engineering interviews.</p></div></div><div className="topic-grid">{topics.map(t => <article className="topic-card" key={t.id}><div className="topic-top"><div className="topic-icon"><BookOpen size={18}/></div><span className="muted-tag">{t.priority}</span></div><h4>{t.name}</h4><p>{t.description}</p><span className="topic-link">Explore topic <ChevronRight size={14}/></span></article>)}</div></section>}

        {active === 'DSA practice' && <section className="panel"><div className="panel-heading"><div><h3>DSA practice workspace</h3><p>Follow a structured problem-solving path with TakeUForward as a learning reference.</p></div><a className="text-button" href="https://takeuforward.org/prep-hub/strivers-a2z-dsa-sheet" target="_blank" rel="noreferrer">Open A2Z Sheet <ArrowUpRight size={15}/></a></div><div className="callout"><Code2 size={19}/><div><b>Striver's A2Z DSA Sheet</b><span>Use the original learning resource for problem statements and editorials. InterviewPilot will add its own progress tracking and original Java explanations in a later phase.</span></div></div><div className="topic-grid">{['Arrays & Hashing','Binary Search','Two Pointers','Sliding Window','Linked Lists','Stacks & Queues','Trees & BST','Heaps','Graphs','Greedy','Backtracking','Dynamic Programming'].map((x,i)=><article className="topic-card compact" key={x}><div className="topic-top"><div className="topic-icon"><Code2 size={17}/></div><span className="muted-tag">{i < 4 ? 'FOUNDATION' : 'CORE'}</span></div><h4>{x}</h4><p>Learn patterns, solve problems and revisit weak areas.</p></article>)}</div></section>}

        {active === 'Company interviews' && <section className="panel"><div className="panel-heading"><div><h3>Company interview intelligence</h3><p>Explore role-specific preparation. Recent reports will be clearly sourced and dated.</p></div></div><div className="callout"><Building2 size={19}/><div><b>Reliable interview intelligence</b><span>Candidate-reported questions, curated public sources and AI practice prompts will be labelled separately. This starter release does not claim the sample questions are recent company reports.</span></div></div><div className="company-grid">{['Amazon','Google','Microsoft','TCS','Infosys','Accenture','Capgemini','Deloitte'].map((c,i)=><button className="company-card" key={c}><div className="company-monogram">{c[0]}</div><b>{c}</b><span>{i < 3 ? 'DSA · Design · Behavioural' : 'Java · SQL · Projects · HR'}</span><ChevronRight size={15}/></button>)}</div></section>}

        {active === 'System design' && <section className="panel"><div className="panel-heading"><div><h3>System design studio</h3><p>Build your understanding from requirements to architecture.</p></div></div><div className="topic-grid">{['URL Shortener','Parking Lot','WhatsApp','Instagram','Netflix','Ride Sharing','Notification Service','Payment Gateway'].map(x=><article className="topic-card" key={x}><div className="topic-icon"><Network size={18}/></div><h4>{x}</h4><p>Requirements, APIs, data model, components, scaling and trade-offs.</p><span className="topic-link">Study case <ChevronRight size={14}/></span></article>)}</div></section>}

        {active === 'Mock interviews' && <section className="panel upload-panel"><div className="upload-illustration"><BrainCircuit size={30}/></div><h2>Practice under interview conditions</h2><p>Mock interview sessions with resume-aware follow-ups, coding rounds and structured feedback are planned for Phase 4.</p><div className="callout"><ShieldCheck size={19}/><div><b>Practice with purpose</b><span>Sessions will assess technical accuracy, problem-solving approach, communication and role fit.</span></div></div></section>}
      </div>
      <footer>© 2026 InterviewPilot <span>Built for the next chapter of your career.</span></footer>
    </main>
  </div>
}

function Stat({ icon, label, value, note, tone }: { icon: React.ReactNode; label: string; value: string; note: string; tone: string }) {
  return <article className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><span>{label}</span><strong>{value}</strong><small>{note}</small></article>
}
