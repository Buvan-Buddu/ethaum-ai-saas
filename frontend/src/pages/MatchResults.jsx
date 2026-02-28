import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, ShieldCheck } from 'lucide-react'

export default function MatchResults() {
  const location = useLocation()
  const navigate = useNavigate()

  const payload = React.useMemo(() => {
    if (location.state) return location.state
    try {
      const raw = localStorage.getItem('ethaum_match_results')
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  }, [location.state])

  const matches = payload?.matches || []

  if (!payload) {
    return (
      <div className="max-w-4xl mx-auto py-12">
        <div className="glass-card text-center">
          <h1 className="text-3xl font-bold mb-2">No match results</h1>
          <p className="text-slate-600 dark:text-white/60">Run the enterprise matchmaker first.</p>
          <div className="mt-6">
            <Link to="/enterprise" className="btn-primary">Go to Enterprise Form</Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto py-12 animate-fadeIn space-y-10">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-success/10 border border-success/20 rounded-full text-success text-xs font-black uppercase">
          <ShieldCheck size={14} /> Verification Complete
        </div>
        <h1 className="text-5xl font-black tracking-tighter">Your Top Matches</h1>
        <p className="text-slate-600 dark:text-white/40">
          Based on your <span className="font-bold">{payload.enterprise?.industry}</span> requirements.
        </p>
      </div>

      <div className="space-y-6">
        {matches.map((res, i) => (
          <div key={res.id} className="glass-card flex flex-col md:flex-row items-center gap-8 p-10 hover:border-accent/40 group relative">
            <div className="absolute top-0 right-0 p-4">
              <div className="text-3xl font-black text-black/5 dark:text-white/5 italic">#{i + 1}</div>
            </div>

            <img src={res.logo_url || 'https://via.placeholder.com/100'} className="size-24 rounded-3xl bg-white" alt={res.name} />

            <div className="flex-grow text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
                <h3 className="text-3xl font-bold">{res.name}</h3>
                <div className="px-3 py-1 bg-accent/20 text-accent-light rounded-lg text-sm font-bold">{res.match_percentage}% Match</div>
              </div>
              <p className="text-slate-600 dark:text-white/60 leading-relaxed text-lg">{res.category} • {res.arr_range} • Score {res.score}</p>
            </div>

            <div className="flex flex-col gap-3 min-w-[180px]">
              <Link to={`/startups/${res.id}`} className="btn-primary flex items-center justify-center gap-2 group/btn">
                <span>View Profile</span>
                <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => {
          localStorage.removeItem('ethaum_match_results')
          navigate('/enterprise')
        }}
        className="flex items-center gap-2 mx-auto text-slate-500 hover:text-slate-900 dark:text-white/20 dark:hover:text-white transition-colors"
      >
        Reset Matchmaker
      </button>
    </div>
  )
}
