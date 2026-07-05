'use client'

import { useState } from 'react'

interface JobFormProps {
  onSubmit: (jobDescription: string, maxCandidates: number) => void
}

const CANDIDATE_OPTIONS = [5, 10, 15, 20]

export default function JobForm({ onSubmit }: JobFormProps) {
  const [jobDescription, setJobDescription] = useState('')
  const [maxCandidates, setMaxCandidates] = useState(10)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!jobDescription.trim()) return
    onSubmit(jobDescription.trim(), maxCandidates)
  }

  return (
    <div className="max-w-3xl mx-auto animate-slide-up">
      <form onSubmit={handleSubmit} className="neon-card p-8">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-1 h-5 rounded-full bg-gradient-to-b from-neon-pink to-neon-blue" />
          <span className="label-mono">Job Description</span>
        </div>

        {/* Textarea */}
        <div className="relative mb-6">
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder={`Paste your full job description here…\n\nExample:\nWe're looking for a Senior Python Developer with 5+ years of experience in FastAPI, PostgreSQL, and AWS. The ideal candidate has worked at a Series B+ startup and has a track record of shipping production APIs at scale.`}
            rows={13}
            className="neon-textarea"
          />
          <span
            className="absolute bottom-3 right-3 font-mono text-xs"
            style={{ color: 'rgba(255,255,255,0.18)' }}
          >
            {jobDescription.length} chars
          </span>
        </div>

        {/* Max candidates */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-1 h-5 rounded-full bg-gradient-to-b from-neon-blue to-neon-pink" />
            <span className="label-mono">Max Candidates to Search</span>
          </div>
          <div className="flex gap-3">
            {CANDIDATE_OPTIONS.map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setMaxCandidates(n)}
                className={`flex-1 py-3 rounded-xl font-mono font-bold text-sm transition-all duration-200
                  ${maxCandidates === n
                    ? 'bg-neon-pink/15 border border-neon-pink text-neon-pink shadow-neon-pink-sm'
                    : 'bg-white/4 border border-white/8 text-white/35 hover:border-white/25 hover:text-white/55'
                  }`}
              >
                {n}
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={!jobDescription.trim()}
          className="btn-gradient"
        >
          <span>⚡ Find Candidates</span>
        </button>
      </form>

      {/* Feature hints */}
      <div className="grid grid-cols-3 gap-4 mt-5">
        {[
          { icon: '🔍', title: 'X-Ray Search', desc: 'Google-powered LinkedIn discovery' },
          { icon: '📊', title: 'AI Scoring', desc: '6-factor weighted ranking' },
          { icon: '💬', title: 'Auto Outreach', desc: 'Personalized message generation' },
        ].map((f) => (
          <div
            key={f.title}
            className="text-center p-4 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}
          >
            <div className="text-2xl mb-1.5">{f.icon}</div>
            <div className="label-mono mb-1" style={{ color: 'rgba(255,255,255,0.55)' }}>{f.title}</div>
            <div className="text-xs" style={{ color: 'rgba(255,255,255,0.3)' }}>{f.desc}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
