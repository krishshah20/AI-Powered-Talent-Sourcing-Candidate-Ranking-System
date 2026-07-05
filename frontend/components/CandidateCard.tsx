'use client'

import { useState } from 'react'

export interface Candidate {
  name: string
  linkedin_url: string
  headline: string
  current_company: string
  location: string
  skills: string[]
  fit_score: number
  score_breakdown: Record<string, number>
  outreach_message: string
}

interface CandidateCardProps {
  candidate: Candidate
  rank: number
}

const SCORE_LABELS: Record<string, string> = {
  skills: 'Skills',
  education: 'Education',
  company: 'Company',
  trajectory: 'Career Path',
  location: 'Location',
  tenure: 'Tenure',
}

function pct(v: number) {
  return Math.min(100, Math.round((v / 10) * 100))
}

function scoreColor(v: number) {
  if (v >= 8) return '#007fff'
  if (v >= 6) return '#ff007f'
  return '#f59e0b'
}

export default function CandidateCard({ candidate, rank }: CandidateCardProps) {
  const [copied, setCopied] = useState(false)
  const [expanded, setExpanded] = useState(false)

  const initials = candidate.name
    .split(' ')
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const copyMessage = async () => {
    if (!candidate.outreach_message) return
    try {
      await navigator.clipboard.writeText(candidate.outreach_message)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* fallback: do nothing */
    }
  }

  const breakdownEntries = Object.entries(candidate.score_breakdown || {}).filter(
    ([, v]) => typeof v === 'number'
  )
  const visibleBreakdown = expanded ? breakdownEntries : breakdownEntries.slice(0, 3)

  const rankBadgeClass =
    rank === 1 ? 'rank-badge-1' :
    rank === 2 ? 'rank-badge-2' :
    rank === 3 ? 'rank-badge-3' : 'rank-badge-other'

  return (
    <div className="neon-card-hover relative overflow-visible">

      {/* Rank badge */}
      <div
        className={`absolute -top-3 -left-3 z-10 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold font-mono text-white ${rankBadgeClass}`}
      >
        {rank}
      </div>

      <div className="p-6">

        {/* ── Header ── */}
        <div className="flex items-start gap-4 mb-5">
          {/* Avatar */}
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-base font-bold font-mono shrink-0"
            style={{
              background: 'linear-gradient(135deg,rgba(255,0,127,0.18),rgba(0,127,255,0.18))',
              border: '1px solid rgba(255,0,127,0.3)',
              boxShadow: '0 0 12px rgba(255,0,127,0.15)',
              color: '#ff3399',
            }}
          >
            {initials}
          </div>

          {/* Info */}
          <div className="min-w-0 flex-1">
            <h3 className="font-bold text-white text-base leading-tight truncate mb-0.5">
              {candidate.name || '—'}
            </h3>
            {candidate.headline && (
              <p className="text-xs leading-snug mb-1 line-clamp-2" style={{ color: 'rgba(255,255,255,0.5)' }}>
                {candidate.headline}
              </p>
            )}
            <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>
              {candidate.current_company && (
                <span style={{ color: 'rgba(51,170,255,0.8)' }}>@ {candidate.current_company}</span>
              )}
              {candidate.current_company && candidate.location && <span>·</span>}
              {candidate.location && <span>{candidate.location}</span>}
            </div>
          </div>
        </div>

        {/* ── Fit Score ── */}
        <div className="mb-5">
          <div className="flex items-center justify-between mb-2">
            <span className="label-mono">Fit Score</span>
            <span
              className="text-2xl font-bold font-mono"
              style={{ color: scoreColor(candidate.fit_score) }}
            >
              {candidate.fit_score.toFixed(1)}
              <span className="text-sm font-normal" style={{ color: 'rgba(255,255,255,0.25)' }}>/10</span>
            </span>
          </div>
          <div className="score-bar">
            <div
              className="score-bar-fill"
              style={{ width: `${pct(candidate.fit_score)}%` }}
            />
          </div>
        </div>

        {/* ── Score Breakdown ── */}
        {breakdownEntries.length > 0 && (
          <div className="mb-5">
            <span className="label-mono block mb-2.5">Score Breakdown</span>
            <div className="space-y-2">
              {visibleBreakdown.map(([key, val]) => (
                <div key={key} className="flex items-center gap-2.5">
                  <span
                    className="text-xs w-20 shrink-0"
                    style={{ color: 'rgba(255,255,255,0.4)', fontFamily: 'monospace' }}
                  >
                    {SCORE_LABELS[key] ?? key}
                  </span>
                  <div className="score-bar flex-1">
                    <div className="score-bar-fill" style={{ width: `${pct(val)}%` }} />
                  </div>
                  <span
                    className="text-xs font-mono w-5 text-right shrink-0"
                    style={{ color: 'rgba(255,255,255,0.55)' }}
                  >
                    {Number(val).toFixed(0)}
                  </span>
                </div>
              ))}
            </div>

            {breakdownEntries.length > 3 && (
              <button
                onClick={() => setExpanded(!expanded)}
                className="mt-2 text-xs transition-colors"
                style={{ color: 'rgba(255,0,127,0.55)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#ff007f')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255,0,127,0.55)')}
              >
                {expanded
                  ? '▲ Show less'
                  : `▼ +${breakdownEntries.length - 3} more`}
              </button>
            )}
          </div>
        )}

        {/* ── Skills ── */}
        {Array.isArray(candidate.skills) && candidate.skills.length > 0 && (
          <div className="mb-5">
            <span className="label-mono block mb-2">Skills</span>
            <div className="flex flex-wrap gap-1.5">
              {candidate.skills.slice(0, 8).map((s, i) => (
                <span key={i} className="skill-badge">{s}</span>
              ))}
            </div>
          </div>
        )}

        {/* ── Outreach Message ── */}
        {candidate.outreach_message && (
          <div className="mb-5">
            <span className="label-mono block mb-2">Outreach Message</span>
            <div className="message-box">{candidate.outreach_message}</div>
          </div>
        )}

        {/* ── Actions ── */}
        <div className="flex gap-3">
          <button
            onClick={copyMessage}
            className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
              copied
                ? 'border border-neon-blue text-neon-blue'
                : 'border text-neon-pink hover:border-neon-pink'
            }`}
            style={{
              background: copied ? 'rgba(0,127,255,0.12)' : 'rgba(255,0,127,0.08)',
              borderColor: copied ? '#007fff' : 'rgba(255,0,127,0.3)',
            }}
          >
            {copied ? '✓ Copied!' : '📋 Copy Message'}
          </button>

          <a
            href={candidate.linkedin_url || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 rounded-xl text-sm font-semibold text-center transition-all duration-200"
            style={{
              background: 'rgba(0,127,255,0.08)',
              border: '1px solid rgba(0,127,255,0.3)',
              color: 'rgba(51,170,255,0.85)',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget
              el.style.background = 'rgba(0,127,255,0.18)'
              el.style.borderColor = '#007fff'
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget
              el.style.background = 'rgba(0,127,255,0.08)'
              el.style.borderColor = 'rgba(0,127,255,0.3)'
            }}
          >
            🔗 LinkedIn
          </a>
        </div>
      </div>
    </div>
  )
}
