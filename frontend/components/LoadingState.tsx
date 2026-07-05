'use client'

import { useEffect, useState } from 'react'

const STEPS = [
  { icon: '🔍', msg: 'Building X-Ray search queries…',     sub: 'Parsing job requirements' },
  { icon: '🌐', msg: 'Searching LinkedIn profiles…',       sub: 'Scanning profile database' },
  { icon: '📋', msg: 'Extracting candidate details…',      sub: 'Reading profile data' },
  { icon: '🔗', msg: 'Enriching with GitHub & web data…',  sub: 'Multi-source collection' },
  { icon: '📊', msg: 'Scoring candidates…',                sub: 'Running 6-factor algorithm' },
  { icon: '💬', msg: 'Generating outreach messages…',      sub: 'AI personalization' },
  { icon: '✨', msg: 'Finalizing results…',                sub: 'Almost there!' },
]

const STEP_INTERVAL_MS = 18000 // ~18 s per step

export default function LoadingState() {
  const [step, setStep] = useState(0)
  const [progress, setProgress] = useState(2)

  useEffect(() => {
    const stepTimer = setInterval(() => {
      setStep((s) => (s < STEPS.length - 1 ? s + 1 : s))
    }, STEP_INTERVAL_MS)

    const progTimer = setInterval(() => {
      setProgress((p) => {
        const target = ((step + 1) / STEPS.length) * 95
        return p < target ? Math.min(p + 0.6, 95) : p
      })
    }, 400)

    return () => { clearInterval(stepTimer); clearInterval(progTimer) }
  }, [step])

  return (
    <div className="max-w-md mx-auto text-center animate-fade-in py-8">

      {/* Spinner rings */}
      <div className="relative w-28 h-28 mx-auto mb-8">
        {/* Outer ring – pink */}
        <div
          className="absolute inset-0 rounded-full border-2 border-transparent animate-spin"
          style={{ borderTopColor: '#ff007f', animationDuration: '1.2s' }}
        />
        {/* Mid ring – blue, reverse */}
        <div
          className="absolute inset-3 rounded-full border-2 border-transparent animate-spin-reverse"
          style={{ borderTopColor: '#007fff' }}
        />
        {/* Inner ring – purple */}
        <div
          className="absolute inset-6 rounded-full border border-transparent animate-spin"
          style={{ borderTopColor: '#8000ff', animationDuration: '0.8s' }}
        />
        {/* Icon */}
        <div className="absolute inset-0 flex items-center justify-center text-3xl select-none">
          {STEPS[step].icon}
        </div>
      </div>

      {/* Status text */}
      <h2 className="text-xl font-bold text-white mb-1 transition-all duration-500">
        {STEPS[step].msg}
      </h2>
      <p className="label-mono mb-8" style={{ color: 'rgba(255,255,255,0.35)' }}>
        {STEPS[step].sub}
      </p>

      {/* Progress bar */}
      <div className="score-bar mb-3">
        <div
          className="score-bar-fill"
          style={{ width: `${progress}%`, transition: 'width 0.8s ease' }}
        />
      </div>

      {/* Step dots */}
      <div className="flex justify-center gap-2 mb-6">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className="rounded-full transition-all duration-300"
            style={{
              width: i === step ? '20px' : '6px',
              height: '6px',
              background:
                i < step
                  ? '#007fff'
                  : i === step
                  ? '#ff007f'
                  : 'rgba(255,255,255,0.15)',
            }}
          />
        ))}
      </div>

      <p className="text-xs font-mono" style={{ color: 'rgba(255,255,255,0.2)' }}>
        This may take 2–5 minutes · LinkedIn rate limits apply
      </p>
    </div>
  )
}
