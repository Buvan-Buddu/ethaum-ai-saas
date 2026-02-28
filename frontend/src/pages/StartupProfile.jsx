import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowDownToLine, ArrowUp, MessageSquare, ShieldCheck, Star, TrendingUp } from 'lucide-react'
import toast from 'react-hot-toast'
import { downloadStartupReportUrl, fetchStartupById, upvoteStartup } from '../lib/api'
import { getAccessToken } from '../lib/auth'

const StartupProfile = () => {
    const { id } = useParams()
    const [loading, setLoading] = React.useState(true)
    const [startup, setStartup] = React.useState(null)

    const load = React.useCallback(async () => {
        setLoading(true)
        try {
            const data = await fetchStartupById(id)
            setStartup(data)
        } catch (e) {
            toast.error(e.message || 'Failed to load startup')
        } finally {
            setLoading(false)
        }
    }, [id])

    React.useEffect(() => {
        load()
    }, [load])

    if (loading) {
        return <div className="glass-card text-center text-slate-600 dark:text-white/60">Loading…</div>
    }

    if (!startup) {
        return (
            <div className="glass-card text-center">
                <p className="font-bold">Startup not found</p>
                <Link to="/startups" className="btn-secondary mt-6 inline-block">Back to Startups</Link>
            </div>
        )
    }

    const avgRating = Number(startup.avg_rating || 0)
    const reviews = Array.isArray(startup.reviews) ? startup.reviews : []

    return (
        <div className="space-y-12 animate-fadeIn pb-20">
            <div className="glass-card relative overflow-hidden flex flex-col md:flex-row gap-10 items-center md:items-start">
                <div className="absolute top-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2 -z-10" />

                <img src={startup.logo_url || 'https://via.placeholder.com/200'} alt={startup.name} className="size-32 rounded-3xl shadow-2xl ring-4 ring-white/5 bg-white" />

                <div className="flex-grow text-center md:text-left">
                    <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 mb-4">
                        <h1 className="text-5xl font-bold">{startup.name}</h1>
                        <span className="px-3 py-1 bg-success/20 text-success rounded-full text-sm font-bold tracking-wide uppercase">{startup.badge}</span>
                        <span className="px-3 py-1 bg-black/5 text-slate-600 rounded-full text-sm font-medium dark:bg-white/5 dark:text-white/60">{startup.category}</span>
                    </div>

                    <p className="text-xl text-slate-600 dark:text-white/60 max-w-2xl mb-8 leading-relaxed">{startup.description}</p>

                    <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <button
                            type="button"
                            onClick={async () => {
                                try {
                                    const updated = await upvoteStartup(startup.id)
                                    setStartup((prev) => ({ ...prev, ...updated }))
                                } catch (e) {
                                    toast.error(e.message || 'Upvote failed')
                                }
                            }}
                            className="btn-primary flex items-center space-x-2 bg-gradient-to-r from-accent to-accent-dark"
                        >
                            <ArrowUp size={20} />
                            <span>Upvote ({startup.upvotes})</span>
                        </button>

                        <a
                            href={downloadStartupReportUrl(startup.id)}
                            onClick={async (e) => {
                                const token = await getAccessToken()
                                if (!token) return
                                // If authenticated, we can attach token via query? Endpoint is public; keep simple.
                                // Prevent default not needed.
                                return e
                            }}
                            className="btn-secondary flex items-center space-x-2"
                        >
                            <ArrowDownToLine size={18} />
                            <span>Download PDF</span>
                        </a>
                    </div>
                </div>

                <div className="flex flex-col items-center justify-center bg-black/5 dark:bg-white/5 rounded-3xl p-8 border border-slate-200 dark:border-white/10 min-w-[200px]">
                    <span className="text-slate-500 dark:text-white/40 text-sm font-semibold uppercase tracking-widest mb-1">AI Credibility</span>
                    <span className="text-6xl font-black text-gradient leading-none">{startup.score}</span>
                    <div className="flex items-center space-x-1 mt-4 text-warning">
                        <Star size={16} fill="currentColor" />
                        <span className="font-bold">{avgRating.toFixed(2)} Average Rating</span>
                    </div>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-12">
                <div className="space-y-8 lg:col-span-1">
                    <SectionTitle icon={<TrendingUp size={20} />} title="Performance Index" />
                    <div className="glass-card grid grid-cols-2 gap-6 bg-black/5 dark:bg-white/5">
                        <Stat label="ARR Range" value={startup.arr_range} sub="Self-reported" />
                        <Stat label="Vision Score" value={`${startup.vision}%`} sub="Quadrant axis" />
                        <Stat label="Execution" value={`${startup.execution}%`} sub="Quadrant axis" />
                        <Stat label="Engagement" value={`${startup.engagement_score}%`} sub="Community" />
                    </div>

                    <SectionTitle icon={<ShieldCheck size={20} />} title="Trust Signals" />
                    <div className="glass-card space-y-4 bg-black/5 dark:bg-white/5">
                        <ComplianceItem label="Verified Reviews" active={reviews.length > 0} />
                        <ComplianceItem label="Credibility Score" active={startup.score >= 55} />
                        <ComplianceItem label="Quadrant Position" active />
                        <ComplianceItem label="PDF Report" active />
                    </div>
                </div>

                <div className="lg:col-span-2 space-y-8">
                    <div className="flex items-center justify-between mb-4">
                        <SectionTitle icon={<MessageSquare size={20} />} title="Enterprise Reviews" />
                        <Link
                            to={`/review/${startup.id}`}
                            className="text-accent-light hover:text-slate-900 dark:hover:text-white transition-colors font-semibold"
                        >
                            Write a Review
                        </Link>
                    </div>

                    {reviews.length === 0 ? (
                        <div className="glass-card text-center text-slate-600 dark:text-white/60">No reviews yet. Be the first to review.</div>
                    ) : (
                        <div className="space-y-6">
                            {reviews.map((review) => (
                                <div key={review.id} className="glass-card hover:translate-x-1 transition-all">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center space-x-4">
                                            <div className="size-10 bg-accent/20 rounded-full flex items-center justify-center font-bold text-accent">R</div>
                                            <div>
                                                <h4 className="font-bold">Verified Enterprise</h4>
                                                <p className="text-xs text-slate-500 dark:text-white/40">{new Date(review.created_at).toLocaleDateString()}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center space-x-1 text-warning">
                                            {[...Array(review.rating)].map((_, i) => (
                                                <Star key={i} size={14} fill="currentColor" />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-slate-800 dark:text-white/80 leading-relaxed mb-6 italic">"{review.review_text}"</p>
                                    <div className="flex flex-wrap gap-6 text-sm">
                                        <div>
                                            <span className="text-slate-500 dark:text-white/40 mr-2">ROI:</span>
                                            <span className="text-success font-bold">{review.roi_score ?? '—'}</span>
                                        </div>
                                        <div>
                                            <span className="text-slate-500 dark:text-white/40 mr-2">Integration:</span>
                                            <span className="text-accent-light font-bold">{review.integration_difficulty ?? '—'}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

const Stat = ({ label, value, sub }) => (
    <div>
        <p className="text-xs font-bold text-slate-500 dark:text-white/40 uppercase mb-1">{label}</p>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-[10px] text-accent-light/60">{sub}</p>
    </div>
)

const ComplianceItem = ({ label, active }) => (
    <div className="flex items-center justify-between">
        <span className={active ? 'text-slate-900 dark:text-white' : 'text-slate-400 dark:text-white/20 line-through'}>{label}</span>
        <ShieldCheck size={16} className={active ? 'text-success' : 'text-slate-300 dark:text-white/10'} />
    </div>
)

const SectionTitle = ({ icon, title }) => (
    <div className="flex items-center space-x-2 mb-2">
        <div className="p-1.5 bg-accent/10 rounded-lg text-accent-light">{icon}</div>
        <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white/90">{title}</h3>
    </div>
)

export default StartupProfile
