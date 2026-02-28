import React from 'react'
import { Area, AreaChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Activity, LogIn, LogOut, Star, TrendingUp, Users } from 'lucide-react'
import toast from 'react-hot-toast'
import { fetchAnalyticsSummary } from '../lib/api'
import { signInWithEmail, signOut } from '../lib/auth'

const COLORS = ['#8b5cf6', '#a78bfa', '#3b82f6', '#10b981', '#f59e0b', '#94a3b8']

const Dashboard = () => {
    const [email, setEmail] = React.useState('')
    const [password, setPassword] = React.useState('')
    const [authLoading, setAuthLoading] = React.useState(false)

    const [loading, setLoading] = React.useState(true)
    const [summary, setSummary] = React.useState(null)

    const load = React.useCallback(async () => {
        setLoading(true)
        try {
            const data = await fetchAnalyticsSummary()
            setSummary(data)
        } catch (e) {
            setSummary(null)
            if (e.status === 401) return
            toast.error(e.message || 'Failed to load analytics')
        } finally {
            setLoading(false)
        }
    }, [])

    React.useEffect(() => {
        load()
    }, [load])

    const authed = Boolean(summary)

    if (!authed) {
        return (
            <div className="max-w-xl mx-auto py-12 animate-fadeIn space-y-8">
                <div className="text-center">
                    <h1 className="text-4xl font-bold">Admin Analytics</h1>
                    <p className="text-slate-600 dark:text-white/60">Sign in with Supabase Auth to view dashboard metrics.</p>
                </div>

                <form
                    className="glass-card space-y-4"
                    onSubmit={async (e) => {
                        e.preventDefault()
                        setAuthLoading(true)
                        try {
                            await signInWithEmail(email, password)
                            toast.success('Signed in')
                            await load()
                        } catch (err) {
                            toast.error(err.message || 'Sign in failed')
                        } finally {
                            setAuthLoading(false)
                        }
                    }}
                >
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-white/60">Email</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent"
                            placeholder="admin@company.com"
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-slate-700 dark:text-white/60">Password</label>
                        <input
                            type="password"
                            required
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent"
                        />
                    </div>
                    <button disabled={authLoading} className="btn-primary w-full py-3 flex items-center justify-center gap-2 disabled:opacity-50">
                        <LogIn size={18} /> {authLoading ? 'Signing in…' : 'Sign In'}
                    </button>
                    <p className="text-xs text-slate-500 dark:text-white/40">
                        This uses your Supabase project users. The backend validates JWTs using `JWT_SECRET`.
                    </p>
                </form>
            </div>
        )
    }

    const stats = {
        totalStartups: summary.total_startups,
        totalReviews: summary.total_reviews,
        avgRating: Number(summary.avg_rating || 0),
        flaggedReviews: summary.flagged_reviews,
    }

    const growthData = (summary.growth || []).map((g) => ({ name: g.period, startups: g.startups }))
    const pieData = (summary.category_distribution || []).map((c) => ({ name: c.category, value: c.count }))

    return (
        <div className="space-y-10 animate-fadeIn pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-4xl font-bold">Ecosystem Analytics</h1>
                    <p className="text-slate-600 dark:text-white/40">Real metrics from Supabase Postgres.</p>
                </div>

                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-3 bg-white dark:bg-white/5 px-4 py-2 rounded-xl border border-slate-200 dark:border-white/10">
                        <Activity size={18} className="text-success" />
                        <span className="text-xs font-bold uppercase tracking-widest">Live</span>
                    </div>
                    <button
                        className="btn-secondary flex items-center gap-2"
                        onClick={async () => {
                            try {
                                await signOut()
                                setSummary(null)
                                toast.success('Signed out')
                            } catch (e) {
                                toast.error(e.message || 'Sign out failed')
                            }
                        }}
                    >
                        <LogOut size={16} /> Sign out
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard icon={<Users className="text-info" />} label="Total Startups" value={stats.totalStartups} />
                <StatCard icon={<Star className="text-warning" />} label="Avg Rating" value={stats.avgRating.toFixed(2)} />
                <StatCard icon={<TrendingUp className="text-success" />} label="Total Reviews" value={stats.totalReviews} />
                <StatCard icon={<Activity className="text-danger" />} label="Flagged Reviews" value={stats.flaggedReviews} />
            </div>

            <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-card space-y-8 min-h-[450px]">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-bold">Growth (Last 6 months)</h3>
                        <div className="px-3 py-1 bg-accent/20 text-accent-light rounded-lg text-xs font-bold">New Startups</div>
                    </div>

                    <div className="h-[320px] w-full mt-4">
                        {loading ? (
                            <div className="h-full flex items-center justify-center text-slate-600 dark:text-white/60">Loading…</div>
                        ) : (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={growthData}>
                                    <defs>
                                        <linearGradient id="colorStartups" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.3} />
                                            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                                    <XAxis dataKey="name" stroke="#ffffff20" tick={{ fill: '#ffffff40' }} fontSize={12} />
                                    <YAxis stroke="#ffffff20" tick={{ fill: '#ffffff40' }} fontSize={12} />
                                    <Tooltip
                                        contentStyle={{ backgroundColor: '#16161a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                        itemStyle={{ color: '#a78bfa', fontWeight: 'bold' }}
                                    />
                                    <Area type="monotone" dataKey="startups" stroke="#8b5cf6" strokeWidth={3} fillOpacity={1} fill="url(#colorStartups)" />
                                </AreaChart>
                            </ResponsiveContainer>
                        )}
                    </div>
                </div>

                <div className="glass-card space-y-6">
                    <h3 className="text-xl font-bold">Category Distribution</h3>
                    <div className="h-[320px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#16161a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                                    itemStyle={{ color: '#a78bfa', fontWeight: 'bold' }}
                                />
                                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={110}>
                                    {pieData.map((_, idx) => (
                                        <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <div className="glass-card">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="text-xl font-bold">Top 5 Startups</h3>
                    <span className="text-xs font-bold text-slate-500 dark:text-white/40 uppercase tracking-widest">By score</span>
                </div>
                <div className="space-y-3">
                    {(summary.top_startups || []).map((s) => (
                        <div key={s.id} className="flex items-center justify-between py-3 border-b border-slate-200 dark:border-white/5 last:border-0">
                            <div className="flex items-center gap-3 min-w-0">
                                <img src={s.logo_url || 'https://via.placeholder.com/40'} alt={s.name} className="size-10 rounded-xl bg-white" />
                                <div className="min-w-0">
                                    <div className="font-bold truncate">{s.name}</div>
                                    <div className="text-xs text-slate-500 dark:text-white/40 truncate">{s.category} • {s.arr_range}</div>
                                </div>
                            </div>
                            <div className="flex items-end gap-4">
                                <div className="text-right">
                                    <div className="text-xs text-slate-500 dark:text-white/40 uppercase font-bold">Score</div>
                                    <div className="text-2xl font-black text-gradient">{s.score}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-xs text-slate-500 dark:text-white/40 uppercase font-bold">Avg</div>
                                    <div className="font-mono text-sm">{Number(s.avg_rating || 0).toFixed(2)}</div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

const StatCard = ({ icon, label, value }) => (
    <div className="glass-card flex flex-col items-start gap-4 p-6 hover:translate-y-[-4px] transition-all">
        <div className="p-3 bg-white/5 rounded-xl border border-white/10">{icon}</div>
        <div>
            <p className="text-slate-500 dark:text-white/40 text-xs font-bold uppercase tracking-widest">{label}</p>
            <div className="flex items-end gap-2">
                <h4 className="text-3xl font-black mt-1">{value}</h4>
            </div>
        </div>
    </div>
)

export default Dashboard
