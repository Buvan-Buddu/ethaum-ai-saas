import React, { useState } from 'react'
import { Users, Filter, Target, ArrowRight, ShieldCheck, ChevronRight, Zap, Building } from 'lucide-react'
import toast from 'react-hot-toast'

const EnterpriseMatch = () => {
    const [step, setStep] = useState(1)
    const [matching, setMatching] = useState(false)
    const [showResults, setShowResults] = useState(false)
    const [formData, setFormData] = useState({
        budget: '$50k - $250k',
        industry: 'Fintech',
        requirement: ''
    })

    const handleMatch = () => {
        setMatching(true)
        setTimeout(() => {
            setMatching(false)
            setShowResults(true)
            toast.success('AI Matchmaking Complete!')
        }, 3000)
    }

    const results = [
        { name: 'NeuralScale', match: 98, reason: 'Matches your requirement for high-load optimization and Fintech compliance.', logo: 'https://images.unsplash.com/photo-1675271591211-126ad94e495d?auto=format&fit=crop&q=80&w=100' },
        { name: 'QuantumOps', match: 92, reason: 'Strongest industry fit for real-time data processing in financial services.', logo: 'https://images.unsplash.com/photo-1639322537228-f7104d413b41?auto=format&fit=crop&q=80&w=100' },
        { name: 'SecureNodes', match: 88, reason: 'Matches your security requirement for SOC2 and encryption standards.', logo: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=100' },
    ]

    return (
        <div className="max-w-4xl mx-auto py-12 animate-fadeIn">
            {!showResults ? (
                <div className="space-y-12">
                    <div className="text-center">
                        <div className="inline-flex p-4 bg-accent/20 rounded-full mb-6 ring-1 ring-accent/30 shadow-xl shadow-accent/10">
                            <Users className="text-accent size-10" />
                        </div>
                        <h1 className="text-6xl font-black mb-4 tracking-tighter">AI Matchmaking</h1>
                        <p className="text-xl text-white/50 max-w-2xl mx-auto">
                            Tell us your requirements, and our AI will find the top 3 startups that match your business needs perfectly.
                        </p>
                    </div>

                    <div className="glass-card p-12 bg-white/5 space-y-10 border-white/10 relative overflow-hidden">
                        {/* Background glow */}
                        <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-[100px] -z-10" />

                        <div className="grid md:grid-cols-2 gap-12">
                            <div className="space-y-4">
                                <label className="text-xs font-black uppercase tracking-widest text-white/40 flex items-center gap-2">
                                    <Target size={14} /> Annual Budget
                                </label>
                                <select
                                    className="w-full bg-background/50 border border-white/20 rounded-2xl px-6 py-4 text-lg font-bold focus:ring-2 focus:ring-accent transition-all cursor-pointer appearance-none"
                                    value={formData.budget}
                                    onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                                >
                                    <option>$10k - $50k</option>
                                    <option>$50k - $250k</option>
                                    <option>$250k - $1M</option>
                                    <option>$1M+</option>
                                </select>
                            </div>

                            <div className="space-y-4">
                                <label className="text-xs font-black uppercase tracking-widest text-white/40 flex items-center gap-2">
                                    <Building size={14} /> Industry Segment
                                </label>
                                <select
                                    className="w-full bg-background/50 border border-white/20 rounded-2xl px-6 py-4 text-lg font-bold focus:ring-2 focus:ring-accent transition-all cursor-pointer appearance-none"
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
                            <label className="text-xs font-black uppercase tracking-widest text-white/40 flex items-center gap-2">
                                <Filter size={14} /> Core Requirements (AI Agents, Cost, Security...)
                            </label>
                            <textarea
                                rows={4}
                                className="w-full bg-background/50 border border-white/20 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-accent transition-all text-lg"
                                placeholder="Describe what your enterprise needs... (e.g. SOC2 compliant agentic infrastructure for automated underwriting)"
                                value={formData.requirement}
                                onChange={(e) => setFormData({ ...formData, requirement: e.target.value })}
                            />
                        </div>

                        <button
                            onClick={handleMatch}
                            disabled={matching}
                            className="w-full btn-primary py-6 text-xl font-bold flex items-center justify-center gap-3 overflow-hidden relative group"
                        >
                            <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000`} />
                            {matching ? (
                                <>
                                    <div className="w-6 h-6 border-4 border-white/20 border-t-white rounded-full animate-spin" />
                                    <span>Analyzing Market...</span>
                                </>
                            ) : (
                                <>
                                    <Zap size={24} className="group-hover:text-warning transition-colors" />
                                    <span>Run AI Matchmaker</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>
            ) : (
                <div className="space-y-10 animate-scaleIn">
                    <div className="text-center space-y-4">
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-success/10 border border-success/20 rounded-full text-success text-xs font-black uppercase">
                            <ShieldCheck size={14} /> Verification Complete
                        </div>
                        <h2 className="text-5xl font-black tracking-tighter">Your Top Matches</h2>
                        <p className="text-white/40">Our AI has selected these 3 startups based on your {formData.industry} requirements.</p>
                    </div>

                    <div className="space-y-6">
                        {results.map((res, i) => (
                            <div key={i} className="glass-card flex flex-col md:flex-row items-center gap-8 p-10 hover:border-accent/40 group relative">
                                <div className="absolute top-0 right-0 p-4">
                                    <div className="text-3xl font-black text-white/5 italic">#{i + 1}</div>
                                </div>

                                <img src={res.logo} className="size-24 rounded-3xl" alt={res.name} />

                                <div className="flex-grow text-center md:text-left">
                                    <div className="flex items-center justify-center md:justify-start gap-4 mb-2">
                                        <h3 className="text-3xl font-bold">{res.name}</h3>
                                        <div className="px-3 py-1 bg-accent/20 text-accent-light rounded-lg text-sm font-bold">
                                            {res.match}% Match
                                        </div>
                                    </div>
                                    <p className="text-white/60 leading-relaxed text-lg">{res.reason}</p>
                                </div>

                                <div className="flex flex-col gap-3 min-w-[180px]">
                                    <button className="btn-primary flex items-center justify-center gap-2 group/btn">
                                        <span>Contact Sales</span>
                                        <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                                    </button>
                                    <button className="btn-secondary text-sm">View Security Doc</button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => setShowResults(false)}
                        className="flex items-center gap-2 mx-auto text-white/20 hover:text-white transition-colors"
                    >
                        Reset Matchmaker
                    </button>
                </div>
            )}
        </div>
    )
}

export default EnterpriseMatch
