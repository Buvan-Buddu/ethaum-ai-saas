import React, { useState } from 'react'
import { Rocket, Sparkles, Building2, Globe, DollarSign, Tag, CheckCircle2 } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'

const Launch = () => {
    const navigate = useNavigate()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        website: '',
        arrRange: '$1M - $5M',
        category: 'SaaS',
        logo: ''
    })

    const handleSubmit = (e) => {
        e.preventDefault()
        setLoading(true)

        // Simulate API call
        setTimeout(() => {
            setLoading(false)
            toast.success('Startup submitted successfully! AI is calculating your score...')
            navigate('/discover')
        }, 2000)
    }

    return (
        <div className="max-w-3xl mx-auto py-12 animate-fadeIn">
            <div className="text-center mb-12">
                <div className="inline-flex p-3 bg-accent/20 rounded-2xl mb-6 ring-1 ring-accent/30 shadow-lg shadow-accent/10">
                    <Rocket className="text-accent size-8" />
                </div>
                <h1 className="text-5xl font-bold mb-4">Launch your Startup</h1>
                <p className="text-xl text-white/60">Submit your AI SaaS and get your first AI Credibility Score.</p>
            </div>

            <form onSubmit={handleSubmit} className="glass-card space-y-8 p-10 bg-gradient-to-br from-card/80 to-background/50">
                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-white/60 flex items-center space-x-2">
                            <Building2 size={14} />
                            <span>Startup Name</span>
                        </label>
                        <input
                            required
                            type="text"
                            placeholder="e.g. NeuralScale"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-white/60 flex items-center space-x-2">
                            <Globe size={14} />
                            <span>Website URL</span>
                        </label>
                        <input
                            required
                            type="url"
                            placeholder="https://neuralscale.ai"
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
                            value={formData.website}
                            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                        />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-sm font-semibold text-white/60 flex items-center space-x-2">
                        <Sparkles size={14} />
                        <span>Short Description</span>
                    </label>
                    <textarea
                        required
                        rows={3}
                        placeholder="What does your AI do? Focus on enterprise value..."
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-white/60 flex items-center space-x-2">
                            <DollarSign size={14} />
                            <span>Current ARR Range</span>
                        </label>
                        <select
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all appearance-none cursor-pointer"
                            value={formData.arrRange}
                            onChange={(e) => setFormData({ ...formData, arrRange: e.target.value })}
                        >
                            <option>$1M - $5M</option>
                            <option>$5M - $10M</option>
                            <option>$10M - $20M</option>
                            <option>$20M - $50M</option>
                            <option>$50M+</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-white/60 flex items-center space-x-2">
                            <Tag size={14} />
                            <span>Primary Category</span>
                        </label>
                        <select
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all appearance-none cursor-pointer"
                            value={formData.category}
                            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        >
                            <option>Infrastructure</option>
                            <option>Security</option>
                            <option>Fintech</option>
                            <option>SaaS</option>
                            <option>Healthcare</option>
                            <option>Generative AI</option>
                        </select>
                    </div>
                </div>

                <div className="pt-8">
                    <button
                        disabled={loading}
                        type="submit"
                        className="btn-primary w-full py-4 text-lg flex items-center justify-center space-x-3 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? (
                            <span className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <CheckCircle2 size={20} />
                                <span>Submit to Leaderboard</span>
                            </>
                        )}
                    </button>
                    <p className="mt-4 text-center text-xs text-white/40">
                        By submitting, you agree to our verification process. AI score takes ~3-5 seconds to generate.
                    </p>
                </div>
            </form>
        </div>
    )
}

export default Launch
