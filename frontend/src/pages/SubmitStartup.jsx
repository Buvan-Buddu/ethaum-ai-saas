import React from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle2, Globe, Rocket, Tag, UploadCloud } from 'lucide-react'
import toast from 'react-hot-toast'
import { createStartup } from '../lib/api'
import { supabase } from '../lib/supabase'

async function uploadLogo(file) {
  const bucket = import.meta.env.VITE_SUPABASE_STORAGE_BUCKET || 'startup-logos'
  const fileExt = file.name.split('.').pop()
  const filePath = `${crypto.randomUUID()}.${fileExt}`

  const { error: uploadError } = await supabase.storage.from(bucket).upload(filePath, file, {
    cacheControl: '3600',
    upsert: false,
  })
  if (uploadError) throw uploadError

  const { data } = supabase.storage.from(bucket).getPublicUrl(filePath)
  return data.publicUrl
}

export default function SubmitStartup() {
  const navigate = useNavigate()
  const [loading, setLoading] = React.useState(false)
  const [logoFile, setLogoFile] = React.useState(null)
  const [formData, setFormData] = React.useState({
    name: '',
    description: '',
    category: 'SaaS',
    arr_range: '$1M - $5M',
    logo_url: '',
    vision: 50,
    execution: 50,
    engagement_score: 50,
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      let logoUrl = formData.logo_url
      if (logoFile) {
        toast.loading('Uploading logo…', { id: 'logo' })
        logoUrl = await uploadLogo(logoFile)
        toast.success('Logo uploaded', { id: 'logo' })
      }

      const created = await createStartup({
        name: formData.name,
        description: formData.description,
        category: formData.category,
        arr_range: formData.arr_range,
        logo_url: logoUrl || undefined,
        vision: Number(formData.vision),
        execution: Number(formData.execution),
        engagement_score: Number(formData.engagement_score),
      })

      toast.success(`Submitted! Score: ${created.score} (${created.badge})`)
      navigate(`/startups/${created.id}`)
    } catch (err) {
      toast.error(err.message || 'Submission failed')
    } finally {
      setLoading(false)
      toast.dismiss('logo')
    }
  }

  return (
    <div className="max-w-3xl mx-auto py-12 animate-fadeIn">
      <div className="text-center mb-12">
        <div className="inline-flex p-3 bg-accent/20 rounded-2xl mb-6 ring-1 ring-accent/30 shadow-lg shadow-accent/10">
          <Rocket className="text-accent size-8" />
        </div>
        <h1 className="text-5xl font-bold mb-4">Submit a Startup</h1>
        <p className="text-slate-600 dark:text-white/60">Launch your AI SaaS and get an EthAum credibility score.</p>
      </div>

      <form onSubmit={handleSubmit} className="glass-card space-y-8 p-10 bg-gradient-to-br from-card/80 to-background/50">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-white/60">Startup Name</label>
            <input
              required
              type="text"
              placeholder="e.g. NeuralScale"
              className="w-full bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-white/60 flex items-center space-x-2">
              <Globe size={14} />
              <span>Logo URL (optional)</span>
            </label>
            <input
              type="url"
              placeholder="https://..."
              className="w-full bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
              value={formData.logo_url}
              onChange={(e) => setFormData({ ...formData, logo_url: e.target.value })}
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-white/60">Short Description</label>
          <textarea
            required
            rows={4}
            placeholder="What does your AI do? Focus on enterprise value…"
            className="w-full bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all resize-none"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-white/60 flex items-center space-x-2">
              <Tag size={14} />
              <span>Primary Category</span>
            </label>
            <select
              className="w-full bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all appearance-none cursor-pointer"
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

          <div className="space-y-2">
            <label className="text-sm font-semibold text-slate-700 dark:text-white/60">ARR Range</label>
            <select
              className="w-full bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all appearance-none cursor-pointer"
              value={formData.arr_range}
              onChange={(e) => setFormData({ ...formData, arr_range: e.target.value })}
            >
              <option>$1M - $5M</option>
              <option>$5M - $10M</option>
              <option>$10M - $20M</option>
              <option>$20M - $50M</option>
              <option>$50M+</option>
            </select>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <MetricField label="Vision" value={formData.vision} onChange={(v) => setFormData({ ...formData, vision: v })} />
          <MetricField label="Execution" value={formData.execution} onChange={(v) => setFormData({ ...formData, execution: v })} />
          <MetricField label="Engagement" value={formData.engagement_score} onChange={(v) => setFormData({ ...formData, engagement_score: v })} />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-700 dark:text-white/60 flex items-center gap-2">
            <UploadCloud size={16} /> Upload Logo (Supabase Storage)
          </label>
          <input
            type="file"
            accept="image/*"
            className="block w-full text-sm text-slate-600 dark:text-white/60 file:mr-4 file:rounded-lg file:border-0 file:bg-accent file:px-4 file:py-2 file:text-white file:font-semibold hover:file:bg-accent-dark"
            onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
          />
          <p className="text-xs text-slate-500 dark:text-white/40">If provided, file upload overrides Logo URL.</p>
        </div>

        <div className="pt-2">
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
          <p className="mt-4 text-center text-xs text-slate-500 dark:text-white/40">
            By submitting, you agree to our verification process.
          </p>
        </div>
      </form>
    </div>
  )
}

function MetricField({ label, value, onChange }) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-semibold text-slate-700 dark:text-white/60">{label} (0-100)</label>
      <input
        type="number"
        min={0}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-accent transition-all"
      />
    </div>
  )
}
