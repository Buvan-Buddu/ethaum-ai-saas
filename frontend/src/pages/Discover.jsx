import React, { useState } from 'react'
import { Search, Filter, ArrowUp, Star, LayoutGrid, List } from 'lucide-react'
import { Link } from 'react-router-dom'

const Discover = () => {
    const [view, setView] = useState('grid')
    const [search, setSearch] = useState('')

    // Placeholder startups data
    const startups = [
        {
            id: 's1',
            name: 'NeuralScale',
            description: 'Autonomous AI infrastructure optimization for cloud-native apps.',
            logo: 'https://images.unsplash.com/photo-1675271591211-126ad94e495d?auto=format&fit=crop&q=80&w=100',
            category: 'Infrastructure',
            upvotes: 842,
            score: 94,
            badge: 'Leader',
            arr: '$10M-$20M'
        },
        {
            id: 's2',
            name: 'EthosGPT',
            description: 'Ethical guardrails and compliance for enterprise LLM deployments.',
            logo: 'https://images.unsplash.com/photo-1614741480742-ac7a96024467?auto=format&fit=crop&q=80&w=100',
            category: 'Security',
            upvotes: 624,
            score: 82,
            badge: 'Visionary',
            arr: '$5M-$10M'
        },
        {
            id: 's3',
            name: 'QuantumOps',
            description: 'Quantum-accelerated data processing for real-time fintech analytics.',
            logo: 'https://images.unsplash.com/photo-1639322537228-f7104d413b41?auto=format&fit=crop&q=80&w=100',
            category: 'Fintech',
            upvotes: 1250,
            score: 98,
            badge: 'Leader',
            arr: '$20M-$50M'
        }
    ]

    const filtered = startups.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.category.toLowerCase().includes(search.toLowerCase())
    )

    return (
        <div className="space-y-8 animate-fadeIn">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold mb-2">Discover AI Startups</h1>
                    <p className="text-white/60">Explore the most credible AI solutions for your enterprise.</p>
                </div>

                <div className="flex items-center space-x-4">
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40 size-4" />
                        <input
                            type="text"
                            placeholder="Search by name or category..."
                            className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent w-64 transition-all"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    <button className="bg-white/5 p-2 rounded-lg border border-white/10 hover:bg-white/10 transition-colors">
                        <Filter size={20} />
                    </button>
                    <div className="flex bg-white/5 rounded-lg p-1 border border-white/10">
                        <button
                            onClick={() => setView('grid')}
                            className={`p-1.5 rounded-md transition-all ${view === 'grid' ? 'bg-accent text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                        >
                            <LayoutGrid size={18} />
                        </button>
                        <button
                            onClick={() => setView('list')}
                            className={`p-1.5 rounded-md transition-all ${view === 'list' ? 'bg-accent text-white shadow-lg' : 'text-white/40 hover:text-white'}`}
                        >
                            <List size={18} />
                        </button>
                    </div>
                </div>
            </div>

            <div className={view === 'grid' ? "grid md:grid-cols-2 lg:grid-cols-3 gap-8" : "space-y-4"}>
                {filtered.map((startup) => (
                    <StartupCard key={startup.id} startup={startup} layout={view} />
                ))}
            </div>
        </div>
    )
}

const StartupCard = ({ startup, layout }) => {
    const isGrid = layout === 'grid'

    return (
        <Link
            to={`/startup/${startup.id}`}
            className={`glass-card group flex ${isGrid ? 'flex-col' : 'items-center justify-between p-4'}`}
        >
            <div className={`flex items-start ${isGrid ? 'mb-6' : 'space-x-4'}`}>
                <img
                    src={startup.logo}
                    alt={startup.name}
                    className={`${isGrid ? 'size-16' : 'size-12'} rounded-xl object-cover ring-1 ring-white/10`}
                />
                {!isGrid && (
                    <div>
                        <h3 className="text-xl font-bold">{startup.name}</h3>
                        <p className="text-white/40 text-sm">{startup.category}</p>
                    </div>
                )}
            </div>

            {isGrid && (
                <div className="flex-grow">
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-semibold tracking-widest text-accent-light uppercase">{startup.category}</span>
                        <div className="flex items-center space-x-1 text-warning">
                            <Star size={14} fill="currentColor" />
                            <span className="text-sm font-bold">{startup.score}</span>
                        </div>
                    </div>
                    <h3 className="text-2xl font-bold mb-3 group-hover:text-accent-light transition-colors">{startup.name}</h3>
                    <p className="text-white/60 text-sm leading-relaxed mb-6 line-clamp-2">
                        {startup.description}
                    </p>
                </div>
            )}

            <div className={`flex items-center justify-between ${isGrid ? 'pt-6 border-t border-white/5' : 'space-x-8'}`}>
                <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${startup.badge === 'Leader' ? 'bg-success/20 text-success' : 'bg-accent/20 text-accent-light'
                        }`}>
                        {startup.badge}
                    </span>
                    <span className="text-white/40 text-xs font-medium">{startup.arr} ARR</span>
                </div>

                <button className="flex items-center space-x-1.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg px-3 py-1.5 transition-all active:scale-95">
                    <ArrowUp size={16} className="group-hover:translate-y-[-2px] transition-transform" />
                    <span className="text-sm font-bold">{startup.upvotes}</span>
                </button>
            </div>
        </Link>
    )
}

export default Discover
