'use client'

import { useState } from 'react'
import JobForm from '@/components/JobForm'
import LoadingState from '@/components/LoadingState'
import CandidateCard, { type Candidate } from '@/components/CandidateCard'

type AppState = 'idle' | 'loading' | 'results' | 'error'

interface SourceResult {
  job_id: string
  candidates_found: number
  top_candidates: Candidate[]
}

export default function Home() {
  const [appState, setAppState] = useState<AppState>('idle')
  const [results, setResults] = useState<SourceResult | null>(null)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const handleSubmit = async (jobDescription: string, maxCandidates: number) => {
    setAppState('loading')
    setErrorMsg(null)

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:8000'
      const res = await fetch(`${apiUrl}/api/source`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ job_description: jobDescription, max_candidates: maxCandidates }),
        // 10-minute timeout — scraping takes time
        signal: AbortSignal.timeout(600_000),
      })

      if (!res.ok) {
        const body = await res.json().catch(() => ({}))
        throw new Error(body?.detail ?? `Server error ${res.status}`)
      }

      const data: SourceResult = await res.json()
      setResults(data)
      setAppState('results')
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unexpected error')
      setAppState('error')
    }
  }

  const reset = () => {
    setResults(null)
    setErrorMsg(null)
    setAppState('idle')
  }

  return (
    <main className="min-h-screen relative overflow-x-hidden" style={{ background: '#0d0d1a' }}>

      {/* Animated grid background */}
      <div className="fixed inset-0 grid-bg pointer-events-none" />

      {/* Ambient glow orbs */}
      <div
        className="fixed pointer-events-none rounded-full blur-3xl"
        style={{
          width: '520px', height: '520px',
          top: '-100px', left: '15%',
          background: 'radial-gradient(circle, rgba(255,0,127,0.07) 0%, transparent 70%)',
        }}
      />
      <div
        className="fixed pointer-events-none rounded-full blur-3xl"
        style={{
          width: '480px', height: '480px',
          bottom: '-80px', right: '10%',
          background: 'radial-gradient(circle, rgba(0,127,255,0.07) 0%, transparent 70%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-14">

        {/* ── Header ── */}
        <header className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-1.5 rounded-full"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-neon-pink animate-pulse" />
            <span className="label-mono" style={{ color: 'rgba(255,0,127,0.75)' }}>AI-Powered Recruitment</span>
            <span className="w-1.5 h-1.5 rounded-full bg-neon-blue animate-pulse" />
          </div>

          <h1 className="text-5xl sm:text-6xl font-extrabold gradient-text mb-3 leading-tight">
            LinkedIn Sourcing Agent
          </h1>
          <p className="text-lg max-w-xl mx-auto" style={{ color: 'rgba(255,255,255,0.4)' }}>
            Drop in a job description and get AI-scored candidates with personalized outreach messages — instantly.
          </p>
        </header>

        {/* ── States ── */}

        {appState === 'idle' && (
          <JobForm onSubmit={handleSubmit} />
        )}

        {appState === 'loading' && (
          <LoadingState />
        )}

        {appState === 'error' && (
          <div className="max-w-lg mx-auto text-center animate-fade-in">
            <div className="neon-card p-10">
              <div className="text-5xl mb-4">⚠️</div>
              <h2 className="text-xl font-bold mb-2" style={{ color: '#f87171' }}>Something went wrong</h2>
              <p className="text-sm mb-8 font-mono" style={{ color: 'rgba(255,255,255,0.45)' }}>
                {errorMsg}
              </p>
              <button onClick={reset} className="btn-neon-pink">
                Try Again
              </button>
            </div>
          </div>
        )}

        {appState === 'results' && results && (
          <div className="animate-fade-in">

            {/* Results meta banner */}
            <div className="flex items-center justify-center gap-3 mb-8">
              <div
                className="inline-flex items-center gap-3 px-6 py-2.5 rounded-full"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <span style={{ color: 'rgba(255,0,127,0.6)' }}>◈</span>
                <span className="text-sm" style={{ color: 'rgba(255,255,255,0.6)' }}>
                  Found{' '}
                  <span className="font-bold" style={{ color: '#ff007f' }}>
                    {results.candidates_found}
                  </span>{' '}
                  candidates — showing top{' '}
                  <span className="font-bold" style={{ color: '#007fff' }}>
                    {results.top_candidates.length}
                  </span>
                </span>
                <span style={{ color: 'rgba(0,127,255,0.6)' }}>◈</span>
              </div>
            </div>

            {/* Candidate grid */}
            {results.top_candidates.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-12">
                {results.top_candidates.map((c, i) => (
                  <CandidateCard key={i} candidate={c} rank={i + 1} />
                ))}
              </div>
            ) : (
              <div className="text-center py-16" style={{ color: 'rgba(255,255,255,0.4)' }}>
                <div className="text-5xl mb-4">🔍</div>
                <p className="text-lg">No candidates found. Try broadening your job description.</p>
              </div>
            )}

            {/* Run again */}
            <div className="text-center">
              <button
                onClick={reset}
                className="btn-neon-blue px-10 py-4 text-base"
                style={{ letterSpacing: '0.08em' }}
              >
                ↺ Run New Search
              </button>
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <footer className="relative z-10 text-center py-6 mt-8"
        style={{ borderTop: '1px solid rgba(255,255,255,0.04)', color: 'rgba(255,255,255,0.18)' }}>
        <p className="text-xs font-mono">
          LinkedIn Sourcing Agent · AI-Powered · Built with FastAPI + Next.js
        </p>
      </footer>
    </main>
  )
}
