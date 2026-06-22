import cors from 'cors'
import express from 'express'

const app = express()
const port = process.env.PORT || 4000

const profile = {
  basics: {
    name: 'Martin Henderson',
    title: 'Senior AI Translation & Data Engineering Developer',
    location: 'Manchester, UK',
    email: 'martin.henderson.ai@protonmail.com',
    summary:
      'Developer focused on multilingual AI systems, translation quality automation, and resilient data platforms for language technology products.',
    links: [
      { label: 'GitHub', url: 'https://github.com/martin-henderson-ai' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/martin-henderson-ai' },
      { label: 'Portfolio', url: 'https://martinhenderson.dev' },
    ],
  },
  expertise: [
    'Large language model adaptation for machine translation quality estimation',
    'Data engineering with Python, Spark, and Airflow on multilingual corpora',
    'Translation memory optimization and terminology extraction workflows',
    'MLOps for NLP pipelines with CI/CD, monitoring, and experiment tracking',
  ],
  experience: [
    {
      company: 'LinguaForge',
      role: 'Lead AI Translation Engineer',
      period: '2022 - Present',
      highlights: [
        'Led rollout of domain-adapted MT pipelines across 11 language pairs, improving post-editing productivity by 34%.',
        'Built retrieval-augmented translation architecture using vector search over 60M aligned segments.',
        'Mentored a cross-functional squad of linguists and engineers to operationalize evaluation benchmarks.',
      ],
    },
    {
      company: 'DataWeave Systems',
      role: 'Senior Data Engineer',
      period: '2019 - 2022',
      highlights: [
        'Designed event-driven ingestion platform for localization telemetry processing 1.3B records per month.',
        'Reduced training dataset preparation time from 18 hours to 3 hours via Spark optimization and Delta Lake partition strategy.',
        'Implemented data quality contracts and anomaly alerts for translation memory and glossary feeds.',
      ],
    },
    {
      company: 'NomadText Labs',
      role: 'NLP Developer',
      period: '2016 - 2019',
      highlights: [
        'Developed language identification and segmentation microservices for low-resource content flows.',
        'Built automatic error categorization tooling for human-in-the-loop translation review teams.',
      ],
    },
  ],
  projects: [
    {
      name: 'Polyglot Drift Watch',
      description:
        'Monitoring framework that detects semantic drift in model outputs across releases and locales.',
      stack: ['Python', 'Great Expectations', 'FastAPI', 'Prometheus'],
    },
    {
      name: 'TermPulse',
      description:
        'Terminology governance dashboard with embedding-based term suggestion and conflict detection.',
      stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'OpenSearch'],
    },
    {
      name: 'Corpus Foundry',
      description:
        'Data platform for aligning, deduplicating, and versioning multilingual corpora for MT training.',
      stack: ['PySpark', 'Airflow', 'S3', 'dbt'],
    },
  ],
  education: [
    {
      institution: 'University of Leeds',
      qualification: 'MSc Data Science',
      period: '2014 - 2015',
    },
    {
      institution: 'University of York',
      qualification: 'BSc Computer Science & Linguistics',
      period: '2010 - 2014',
    },
  ],
  certifications: [
    'AWS Certified Data Analytics - Specialty',
    'Google Professional Machine Learning Engineer',
    'DeepLearning.AI NLP Specialization',
  ],
}

app.use(cors())

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.get('/api/profile', (_req, res) => {
  res.json(profile)
})

app.listen(port, () => {
  console.log(`CV API running on http://localhost:${port}`)
})
