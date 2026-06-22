import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [profile, setProfile] = useState(null)
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch('/api/profile')
        if (!response.ok) {
          throw new Error('Unable to load profile data')
        }
        const data = await response.json()
        setProfile(data)
        setStatus('ready')
      } catch {
        setStatus('error')
      }
    }

    loadProfile()
  }, [])

  if (status === 'loading') {
    return (
      <main className="app-shell">
        <section className="card loading-card">
          <p>Building Martin Henderson&apos;s profile...</p>
        </section>
      </main>
    )
  }

  if (status === 'error' || !profile) {
    return (
      <main className="app-shell">
        <section className="card error-card">
          <h1>Could not load CV data</h1>
          <p>Please ensure the Express backend is running on port 4000.</p>
        </section>
      </main>
    )
  }

  return (
    <main className="app-shell">
      <header className="card hero-card reveal-1">
        <p className="eyebrow">Curriculum Vitae</p>
        <h1>{profile.basics.name}</h1>
        <h2>{profile.basics.title}</h2>
        <p className="lead">{profile.basics.summary}</p>
        <div className="meta">
          <span>{profile.basics.location}</span>
          <a href={`mailto:${profile.basics.email}`}>{profile.basics.email}</a>
        </div>
        <div className="link-row">
          {profile.basics.links.map((link) => (
            <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      </header>

      <section className="grid-layout">
        <article className="card reveal-2">
          <h3>Core Expertise</h3>
          <ul>
            {profile.expertise.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>

        <article className="card reveal-3">
          <h3>Certifications</h3>
          <ul>
            {profile.certifications.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>

      <section className="card reveal-4">
        <h3>Professional Experience</h3>
        <div className="timeline">
          {profile.experience.map((role) => (
            <article key={role.company} className="timeline-item">
              <div className="timeline-heading">
                <h4>{role.role}</h4>
                <p>
                  {role.company} <span>{role.period}</span>
                </p>
              </div>
              <ul>
                {role.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="card reveal-5">
        <h3>Selected Projects</h3>
        <div className="project-grid">
          {profile.projects.map((project) => (
            <article key={project.name} className="project-card">
              <h4>{project.name}</h4>
              <p>{project.description}</p>
              <p className="stack">{project.stack.join(' - ')}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="card reveal-6">
        <h3>Education</h3>
        <div className="education-list">
          {profile.education.map((entry) => (
            <article key={entry.institution}>
              <h4>{entry.qualification}</h4>
              <p>
                {entry.institution} <span>{entry.period}</span>
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
