import React from 'react'
import { Link } from 'react-router-dom'
import { Rocket, ShieldCheck, Target, Zap, TrendingUp, Award, ArrowRight } from 'lucide-react'

const Landing = () => {
    return (
        <div className="space-y-32 py-12">
            {/* Hero Section */}
            <section className="relative text-center px-4 max-w-5xl mx-auto">
                <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/20 rounded-full blur-[120px] -z-10" />

                <div className="inline-flex items-center space-x-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full mb-8 hover:bg-white/10 transition-colors cursor-pointer group">
                    <Zap className="text-warning size-4 fill-warning" />
                    <span className="text-sm font-medium text-white/80 tracking-wide uppercase">New: AI Credibility v2.0 is Live</span>
                    <ArrowRight className="size-4 text-white/40 group-hover:translate-x-1 transition-transform" />
                </div>

                <h1 className="text-6xl md:text-8xl font-bold tracking-tight mb-8">
                    The Future of <span className="text-gradient">AI SaaS</span> Discovery
                </h1>

                <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed">
                    The first AI-powered marketplace for Series A–D startups. Combining performance metrics, enterprise reviews, and Gartner-style positioning into one credibility score.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <Link to="/startups" className="btn-primary px-10 py-4 text-lg w-full sm:w-auto">
                        Explore Market
                    </Link>
                    <Link to="/enterprise" className="btn-secondary px-10 py-4 text-lg w-full sm:w-auto flex items-center justify-center space-x-2">
                        <ShieldCheck className="size-5" />
                        <span>Match for Enterprise</span>
                    </Link>
                </div>

                <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 opacity-40">
                    <div className="text-2xl font-bold">Product Hunt++</div>
                    <div className="text-2xl font-bold">G2 Focused</div>
                    <div className="text-2xl font-bold">Gartner Engine</div>
                    <div className="text-2xl font-bold">AppSumo Pro</div>
                </div>
            </section>

            {/* Features Grid */}
            <section className="container mx-auto px-4">
                <div className="grid md:grid-cols-3 gap-8">
                    <FeatureCard
                        icon={<Rocket className="text-info" />}
                        title="Startup Launch System"
                        description="Launch your AI startup to a curated community of investors and enterprise buyers. Get upvoted and climb the leaderboard."
                    />
                    <FeatureCard
                        icon={<Target className="text-accent" />}
                        title="AI Credibility Score"
                        description="Our proprietary algorithm evaluates ROI, integration difficulty, and ARR to give you a score that actually matters."
                    />
                    <FeatureCard
                        icon={<Award className="text-warning" />}
                        title="Smart Quadrant"
                        description="Automated Gartner-style positioning. See exactly where your startup stands against competitors in real-time."
                    />
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-4xl mx-auto px-4">
                <div className="glass-card bg-gradient-to-br from-accent/10 to-transparent p-12 text-center relative overflow-hidden">
                    <div className="relative z-10">
                        <h2 className="text-4xl font-bold mb-6">Ready to scale your AI SaaS?</h2>
                        <p className="text-white/60 mb-10 text-lg max-w-xl mx-auto">
                            Join 500+ Series A–D startups already using EthAum.ai to connect with enterprise decision-makers.
                        </p>
                        <Link to="/submit" className="btn-primary px-12 py-4 text-lg">
                            Get Started Now
                        </Link>
                    </div>
                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2" />
                </div>
            </section>
        </div>
    )
}

const FeatureCard = ({ icon, title, description }) => (
    <div className="glass-card flex flex-col items-start text-left">
        <div className="bg-white/5 p-4 rounded-xl mb-6 ring-1 ring-white/10">
            {React.cloneElement(icon, { size: 28 })}
        </div>
        <h3 className="text-2xl font-bold mb-4">{title}</h3>
        <p className="text-white/60 leading-relaxed">{description}</p>
    </div>
)

export default Landing
