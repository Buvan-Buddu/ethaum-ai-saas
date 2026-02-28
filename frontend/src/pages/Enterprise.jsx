import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Building, Filter, Target, Users, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import { runMatchmaking } from '../lib/api'

export default function Enterprise() {
  const navigate = useNavigate()
  const [matching, setMatching] = React.useState(false)
  const [formData, setFormData] = React.useState({
    name: '',
    budget_range: '$50k - $250k',
    industry: 'Fintech',
    needs: '',
  })

  const handleMatch = async () => {
    setMatching(true)
    try {
      const payload = await runMatchmaking(formData)
      localStorage.setItem('ethaum_match_results', JSON.stringify(payload))
      toast.success('Matchmaking complete')
      navigate('/match-results', { state: payload })
    } catch (e) {
      toast.error(e.message || 'Matchmaking failed')
    } finally {
      setMatching(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto py-12 animate-fadeIn">
      <div className="space-y-12">
        <div className="text-center">
          <div className="inline-flex p-4 bg-accent/20 rounded-full mb-6 ring-1 ring-accent/30 shadow-xl shadow-accent/10">
            <Users className="text-accent size-10" />
          </div>
          <h1 className="text-6xl font-black mb-4 tracking-tighter">Enterprise Matchmaking</h1>
          <p className="text-xl text-slate-600 dark:text-white/50 max-w-2xl mx-auto">
            Tell us your requirements, and EthAum.ai will return the top 3 startups with a match percentage.
          </p>
        </div>

        <div className="glass-card p-12 bg-white/5 space-y-10 border-slate-200 dark:border-white/10 relative overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -z-10" />

          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-4">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-white/40 flex items-center gap-2">
                <Target size={14} /> Annual Budget
              </label>
              <select
                className="w-full bg-white border border-slate-200 dark:bg-background/50 dark:border-white/20 rounded-2xl px-6 py-4 text-lg font-bold focus:ring-2 focus:ring-accent transition-all cursor-pointer appearance-none"
                value={formData.budget_range}
                onChange={(e) => setFormData({ ...formData, budget_range: e.target.value })}
              >
                <option>$10k - $50k</option>
                <option>$50k - $250k</option>
                <option>$250k - $1M</option>
                <option>$1M+</option>
              </select>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-white/40 flex items-center gap-2">
                <Building size={14} /> Industry Segment
              </label>
              <select
                className="w-full bg-white border border-slate-200 dark:bg-background/50 dark:border-white/20 rounded-2xl px-6 py-4 text-lg font-bold focus:ring-2 focus:ring-accent transition-all cursor-pointer appearance-none"
                value={formData.industry}
                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
              >
                <option>Fintech</option>
                <option>E-commerce</option>
                <option>Healthcare</option>
                <option>Manufacturing</option>
                <option>SaaS & DevTools</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            <label className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-white/40 flex items-center gap-2">
              <Filter size={14} /> Core Requirements (AI Agents, Cost, Security…)
            </label>
            <textarea
              rows={4}
              className="w-full bg-white border border-slate-200 dark:bg-background/50 dark:border-white/20 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all text-lg"
              placeholder="Describe what your enterprise needs…"
              value={formData.needs}
              onChange={(e) => setFormData({ ...formData, needs: e.target.value })}
            />
          </div>

          <button
            onClick={handleMatch}
            disabled={matching}
            className="w-full btn-primary py-6 text-xl font-bold flex items-center justify-center gap-3 overflow-hidden relative group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
            {matching ? (
              <>
                <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                <span>Analyzing Market…</span>
              </>
            ) : (
              <>
                <Zap size={24} className="group-hover:text-warning transition-colors" />
                <span>Run Matchmaker</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
