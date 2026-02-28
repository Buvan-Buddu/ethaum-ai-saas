import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowUp, LayoutGrid, List, Search, Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { fetchStartups, upvoteStartup } from '../lib/api'

function badgeClasses(badge) {
  if (badge === 'Leader') return 'bg-success/20 text-success'
  if (badge === 'Visionary') return 'bg-accent/20 text-accent-light'
  if (badge === 'Challenger') return 'bg-info/20 text-info'
  return 'bg-white/10 text-white/70 dark:bg-white/5 dark:text-white/40'
}

export default function Startups() {
  const [view, setView] = React.useState('grid')
  const [search, setSearch] = React.useState('')
  const [loading, setLoading] = React.useState(true)
  const [items, setItems] = React.useState([])

  const load = React.useCallback(async () => {
    setLoading(true)
    try {
      const data = await fetchStartups({ search: search.trim() || undefined })
      setItems(Array.isArray(data) ? data : [])
    } catch (e) {
      toast.error(e.message || 'Failed to load startups')
    } finally {
      setLoading(false)
    }
  }, [search])

  React.useEffect(() => {
    load()
  }, [load])

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-4xl font-bold mb-2">Startups Leaderboard</h1>
          <p className="text-slate-600 dark:text-white/60">Ranked by AI Credibility Score. Upvote and review to validate.</p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 dark:text-white/40 size-4" />
            <input
              type="text"
              placeholder="Search by name or category..."
              className="bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent w-64 transition-all"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="flex bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-lg p-1">
            <button
              onClick={() => setView('grid')}
              className={`p-1.5 rounded-md transition-all ${view === 'grid' ? 'bg-accent text-white shadow-lg' : 'text-slate-500 hover:text-slate-900 dark:text-white/40 dark:hover:text-white'}`}
            >
              <LayoutGrid size={18} />
            </button>
            <button
              onClick={() => setView('list')}
              className={`p-1.5 rounded-md transition-all ${view === 'list' ? 'bg-accent text-white shadow-lg' : 'text-slate-500 hover:text-slate-900 dark:text-white/40 dark:hover:text-white'}`}
            >
              <List size={18} />
            </button>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="glass-card text-center text-slate-600 dark:text-white/60">Loading startups…</div>
      ) : items.length === 0 ? (
        <div className="glass-card text-center">
          <p className="text-lg font-bold mb-2">No startups found</p>
          <p className="text-slate-600 dark:text-white/60">Try a different search, or submit a new startup.</p>
          <div className="mt-6">
            <Link to="/submit" className="btn-primary">Submit a Startup</Link>
          </div>
        </div>
      ) : (
        <div className={view === 'grid' ? 'grid md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-4'}>
          {items.map((startup) => (
            <StartupCard key={startup.id} startup={startup} layout={view} onUpvote={async () => {
              try {
                const updated = await upvoteStartup(startup.id)
                setItems((prev) => prev.map((s) => (s.id === startup.id ? updated : s)))
              } catch (e) {
                toast.error(e.message || 'Upvote failed')
              }
            }} />
          ))}
        </div>
      )}
    </div>
  )
}

function StartupCard({ startup, layout, onUpvote }) {
  const isGrid = layout === 'grid'

  return (
    <Link
      to={`/startups/${startup.id}`}
      className={`glass-card group flex ${isGrid ? 'flex-col' : 'items-center justify-between p-4'} hover:translate-y-[-2px]`}
    >
      <div className={`flex items-start ${isGrid ? 'mb-6' : 'space-x-4'}`}>
        <img
          src={startup.logo_url || 'https://via.placeholder.com/100'}
          alt={startup.name}
          className={`${isGrid ? 'size-16' : 'size-12'} rounded-xl object-cover ring-1 ring-white/10 bg-white`}
          loading="lazy"
        />
        {!isGrid && (
          <div>
            <h3 className="text-xl font-bold">{startup.name}</h3>
            <p className="text-slate-500 dark:text-white/40 text-sm">{startup.category}</p>
          </div>
        )}
      </div>

      {isGrid && (
        <div className="flex-grow">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold tracking-widest text-accent-light uppercase">{startup.category}</span>
            <div className="flex items-center space-x-1 text-warning">
              <Star size={14} fill="currentColor" />
              <span className="text-sm font-bold">{Number(startup.avg_rating || 0).toFixed(1)}</span>
            </div>
          </div>
          <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-light transition-colors">{startup.name}</h3>
          <p className="text-slate-600 dark:text-white/60 text-sm leading-relaxed mb-6 line-clamp-2">{startup.description}</p>
        </div>
      )}

      <div className={`flex items-center justify-between ${isGrid ? 'pt-6 border-t border-slate-200 dark:border-white/5' : 'space-x-8'}`}>
        <div className="flex items-center space-x-2">
          <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${badgeClasses(startup.badge)}`}>{startup.badge}</span>
          <span className="text-slate-500 dark:text-white/40 text-xs font-medium">{startup.arr_range} ARR</span>
          <span className="text-slate-500 dark:text-white/40 text-xs font-medium">Score {startup.score}</span>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault()
            e.stopPropagation()
            onUpvote?.()
          }}
          className="flex items-center space-x-1.5 bg-white hover:bg-slate-50 border border-slate-200 dark:bg-white/5 dark:hover:bg-white/10 dark:border-white/10 rounded-lg px-3 py-1.5 transition-all active:scale-95"
        >
          <ArrowUp size={16} className="group-hover:translate-y-[-2px] transition-transform" />
          <span className="text-sm font-bold">{startup.upvotes}</span>
        </button>
      </div>
    </Link>
  )
}
