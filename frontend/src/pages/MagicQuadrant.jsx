import React from 'react'
import { ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Cell } from 'recharts'
import { LayoutGrid, Info } from 'lucide-react'
import toast from 'react-hot-toast'
import { fetchStartups } from '../lib/api'

const MagicQuadrant = () => {
    const [loading, setLoading] = React.useState(true)
    const [data, setData] = React.useState([])

    React.useEffect(() => {
        let mounted = true
        ;(async () => {
            setLoading(true)
            try {
                const startups = await fetchStartups()
                const mapped = (Array.isArray(startups) ? startups : []).map((s) => {
                    const vision = Number(s.vision || 0)
                    const execution = Number(s.execution || 0)

                    // Spec classification with x=Vision, y=Execution
                    // Top-right = Leader
                    // Top-left = Visionary
                    // Bottom-right = Challenger
                    // Bottom-left = Niche
                    const category = execution >= 50
                        ? (vision >= 50 ? 'Leader' : 'Visionary')
                        : (vision >= 50 ? 'Challenger' : 'Niche')

                    return { id: s.id, name: s.name, vision, execution, category }
                })
                if (mounted) setData(mapped)
            } catch (e) {
                toast.error(e.message || 'Failed to load quadrant data')
            } finally {
                if (mounted) setLoading(false)
            }
        })()
        return () => {
            mounted = false
        }
    }, [])

    const COLORS = {
        Leader: '#8b5cf6',
        Visionary: '#a78bfa',
        Challenger: '#3b82f6',
        Niche: '#94a3b8'
    }

    const CustomTooltip = ({ active, payload }) => {
        if (active && payload && payload.length) {
            const startup = payload[0].payload
            return (
                <div className="bg-card border border-white/10 p-4 rounded-xl shadow-2xl backdrop-blur-xl">
                    <p className="font-bold text-lg mb-1">{startup.name}</p>
                    <p className="text-accent-light text-sm font-semibold mb-3">{startup.category}</p>
                    <div className="space-y-1 text-xs">
                        <div className="flex justify-between gap-8">
                            <span className="text-white/40">Vision Score:</span>
                            <span className="font-mono text-white">{startup.vision}</span>
                        </div>
                        <div className="flex justify-between gap-8">
                            <span className="text-white/40">Execution Score:</span>
                            <span className="font-mono text-white">{startup.execution}</span>
                        </div>
                    </div>
                </div>
            )
        }
        return null
    }

    return (
        <div className="space-y-12 animate-fadeIn pb-20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-bold flex items-center gap-3">
                        <LayoutGrid className="text-accent" />
                        <span>AI Magic Quadrant</span>
                    </h1>
                    <p className="text-white/60">Gartner-style positioning based on market vision and execution reliability.</p>
                </div>

                <div className="flex gap-4">
                    <div className="glass-card flex items-center gap-6 px-6 py-2 bg-white/5 text-xs font-bold text-white/40">
                        <div className="flex items-center gap-2"><div className="size-2 rounded-full bg-accent" /> Leaders</div>
                        <div className="flex items-center gap-2"><div className="size-2 rounded-full bg-accent-light" /> Visionaries</div>
                        <div className="flex items-center gap-2"><div className="size-2 rounded-full bg-info" /> Challengers</div>
                        <div className="flex items-center gap-2"><div className="size-2 rounded-full bg-white/20" /> Niche</div>
                    </div>
                </div>
            </div>

            <div className="glass-card relative h-[600px] w-full bg-card/40 border-white/10 overflow-hidden group">
                {/* Quadrant Labels */}
                <div className="absolute top-8 left-8 text-xs font-black uppercase tracking-widest text-white/20">Challengers</div>
                <div className="absolute top-8 right-8 text-xs font-black uppercase tracking-widest text-accent-light/40">Leaders</div>
                <div className="absolute bottom-12 left-8 text-xs font-black uppercase tracking-widest text-white/10">Niche Players</div>
                <div className="absolute bottom-12 right-8 text-xs font-black uppercase tracking-widest text-white/20">Visionaries</div>

                {loading ? (
                    <div className="h-full flex items-center justify-center text-white/60">Loading quadrant…</div>
                ) : (
                    <ResponsiveContainer width="100%" height="100%">
                        <ScatterChart margin={{ top: 40, right: 40, bottom: 60, left: 60 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} horizontal={false} />
                            <XAxis
                                type="number"
                                dataKey="vision"
                                name="Vision"
                                domain={[0, 100]}
                                stroke="#ffffff20"
                                tick={{ fill: '#ffffff40' }}
                                label={{ value: 'Vision Score →', position: 'bottom', fill: '#ffffff60', fontSize: 13, fontWeight: 'bold' }}
                            />
                            <YAxis
                                type="number"
                                dataKey="execution"
                                name="Execution"
                                domain={[0, 100]}
                                stroke="#ffffff20"
                                tick={{ fill: '#ffffff40' }}
                                label={{ value: 'Execution Score ↑', angle: -90, position: 'left', fill: '#ffffff60', fontSize: 13, fontWeight: 'bold' }}
                            />
                            <ZAxis type="number" range={[100, 100]} />

                            <ReferenceLine x={50} stroke="#ffffff10" strokeWidth={2} />
                            <ReferenceLine y={50} stroke="#ffffff10" strokeWidth={2} />

                            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: '#8b5cf6' }} />

                            <Scatter name="Startups" data={data}>
                                {data.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={COLORS[entry.category]}
                                        className="cursor-pointer hover:stroke-white hover:stroke-[2px] transition-all"
                                    />
                                ))}
                            </Scatter>
                        </ScatterChart>
                    </ResponsiveContainer>
                )}
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                <div className="glass-card p-8 bg-white/5 space-y-4">
                    <div className="flex items-center gap-3 text-white mb-2 font-bold uppercase tracking-tighter">
                        <Info size={18} className="text-accent" />
                        How we calculate positioning
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed">
                        Our Magic Quadrant analysis uses a multi-factor weighting engine. <strong>Vision</strong> scores are derived from product roadmap integrity, TAM analysis, and innovation frequency. <strong>Execution</strong> scores focus on historical ARR growth, user retention rates, and enterprise review sentiment.
                    </p>
                </div>
                <div className="glass-card p-8 bg-white/5 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="font-bold">Quadrant Rules</h3>
                    </div>
                    <div className="space-y-3 text-sm text-white/60">
                        <div>Top-right: <span className="text-accent-light font-bold">Leader</span></div>
                        <div>Top-left: <span className="text-accent-light font-bold">Visionary</span></div>
                        <div>Bottom-right: <span className="text-accent-light font-bold">Challenger</span></div>
                        <div>Bottom-left: <span className="text-accent-light font-bold">Niche</span></div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MagicQuadrant
