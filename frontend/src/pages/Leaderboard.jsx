import React, { useState } from 'react'
import { Trophy, ArrowUp, Zap, Filter, TrendingUp, Medal } from 'lucide-react'
import { Link } from 'react-router-dom'

const Leaderboard = () => {
    const [filter, setFilter] = useState('Today')

    const rankData = [
        { rank: 1, name: 'QuantumOps', score: 98.4, growth: '+24%', upvotes: '1.2k', logo: 'https://images.unsplash.com/photo-1639322537228-f7104d413b41?auto=format&fit=crop&q=80&w=100' },
        { rank: 2, name: 'NeuralScale', score: 94.2, growth: '+18%', upvotes: '842', logo: 'https://images.unsplash.com/photo-1675271591211-126ad94e495d?auto=format&fit=crop&q=80&w=100' },
        { rank: 3, name: 'EthosGPT', score: 82.5, growth: '+12%', upvotes: '624', logo: 'https://images.unsplash.com/photo-1614741480742-ac7a96024467?auto=format&fit=crop&q=80&w=100' },
        { rank: 4, name: 'SecureNodes', score: 79.8, growth: '+9%', upvotes: '512', logo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=100' },
        { rank: 5, name: 'DataFlow AI', score: 76.1, growth: '+15%', upvotes: '480', logo: 'https://images.unsplash.com/photo-1551288049-bb848a4f68a6?auto=format&fit=crop&q=80&w=100' },
    ]

    return (
        <div className="max-w-4xl mx-auto py-12 animate-fadeIn">
            <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 text-center md:text-left">
                <div>
                    <h1 className="text-5xl font-bold flex items-center justify-center md:justify-start gap-4">
                        <Trophy className="text-warning size-10" />
                        <span>Leaderboard</span>
                    </h1>
                    <p className="text-white/60 mt-2">Ranked by our proprietary AI Credibility Algorithm.</p>
                </div>

                <div className="flex bg-white/5 rounded-xl p-1.5 border border-white/10">
                    {['Today', 'Weekly', 'Monthly', 'All-Time'].map((t) => (
                        <button
                            key={t}
                            onClick={() => setFilter(t)}
                            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${filter === t ? 'bg-accent text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                {rankData.map((item) => (
                    <div
                        key={item.rank}
                        className={`glass-card flex items-center px-8 py-6 group hover:translate-x-2 transition-all duration-300 ${item.rank === 1 ? 'border-warning/30 bg-warning/5' : ''}`}
                    >
                        <div className="w-12 flex-shrink-0">
                            {item.rank <= 3 ? (
                                <Medal className={`size-8 ${item.rank === 1 ? 'text-warning' : item.rank === 2 ? 'text-white/60' : 'text-orange-400'}`} />
                            ) : (
                                <span className="text-2xl font-black text-white/20 italic ml-2">{item.rank}</span>
                            )}
                        </div>

                        <img src={item.logo} className="size-14 rounded-xl shadow-lg shadow-black/50 mx-6 ring-1 ring-white/10" alt={item.name} />

                        <div className="flex-grow min-w-0">
                            <Link to={`/startup/${item.rank}`} className="text-xl font-bold group-hover:text-accent-light transition-colors truncate block">
                                {item.name}
                            </Link>
                            <div className="flex items-center space-x-4 mt-1">
                                <div className="flex items-center text-success text-xs font-bold">
                                    <TrendingUp size={12} className="mr-1" />
                                    {item.growth}
                                </div>
                                <div className="text-white/40 text-xs">Infrastructure</div>
                            </div>
                        </div>

                        <div className="flex items-center space-x-12">
                            <div className="text-center hidden sm:block">
                                <p className="text-[10px] uppercase tracking-widest text-white/40 font-bold mb-1">AI Score</p>
                                <p className="text-2xl font-black text-gradient">{item.score}</p>
                            </div>

                            <button className="flex flex-col items-center justify-center bg-white/5 hover:bg-accent hover:border-accent border border-white/10 rounded-xl px-4 py-3 min-w-[80px] transition-all group-hover:scale-105 active:scale-95">
                                <ArrowUp size={20} className="mb-1" />
                                <span className="text-sm font-black">{item.upvotes}</span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-12 text-center p-8 bg-accent/5 rounded-3xl border border-accent/10">
                <p className="text-sm text-white/40 mb-6">Want to see your startup here? Apply for verification.</p>
                <Link to="/launch" className="btn-primary">Apply Now</Link>
            </div>
        </div>
    )
}

export default Leaderboard
