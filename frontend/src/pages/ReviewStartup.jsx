import React from 'react'
import { useNavigate, useParams, Link } from 'react-router-dom'
import { Star } from 'lucide-react'
import toast from 'react-hot-toast'
import { addReview, fetchStartupById } from '../lib/api'

export default function ReviewStartup() {
  const { startupId } = useParams()
  const navigate = useNavigate()
  const [startup, setStartup] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
  const [submitting, setSubmitting] = React.useState(false)

  const [rating, setRating] = React.useState(5)
  const [roiScore, setRoiScore] = React.useState(8)
  const [integrationDifficulty, setIntegrationDifficulty] = React.useState(3)
  const [reviewText, setReviewText] = React.useState('')

  React.useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      try {
        const data = await fetchStartupById(startupId)
        if (mounted) setStartup(data)
      } catch (e) {
        toast.error(e.message || 'Failed to load startup')
      } finally {
        if (mounted) setLoading(false)
      }
    })()
    return () => {
      mounted = false
    }
  }, [startupId])

  const submit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    try {
      await addReview({
        startup_id: startupId,
        rating,
        roi_score: roiScore,
        integration_difficulty: integrationDifficulty,
        review_text: reviewText,
      })
      toast.success('Review submitted. AI verification applied.')
      navigate(`/startups/${startupId}`)
    } catch (err) {
      toast.error(err.message || 'Failed to submit review')
    } finally {
      setSubmitting(false)
    }
  }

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

  return (
    <div className="max-w-3xl mx-auto py-12 animate-fadeIn space-y-10">
      <div className="text-center">
        <h1 className="text-5xl font-bold mb-3">Write a Review</h1>
        <p className="text-slate-600 dark:text-white/60">Reviewing: <span className="font-bold">{startup.name}</span></p>
      </div>

      <form onSubmit={submit} className="glass-card border-accent/20 bg-accent/5 p-8">
        <h2 className="text-xl font-bold mb-6">Rate this Startup</h2>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-white/60">Rating (1-5)</label>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setRating(n)}
                  className={`size-10 rounded-lg flex items-center justify-center transition-all ${rating >= n ? 'bg-warning text-black' : 'bg-white/60 text-slate-400 dark:bg-white/5 dark:text-white/20'}`}
                >
                  <Star size={20} fill={rating >= n ? 'black' : 'none'} />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-white/60">ROI Score (1-10)</label>
            <input
              type="number"
              min={1}
              max={10}
              value={roiScore}
              onChange={(e) => setRoiScore(Number(e.target.value))}
              className="bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-lg px-4 py-2 w-full"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-white/60">Integration Difficulty (1-5)</label>
            <input
              type="number"
              min={1}
              max={5}
              value={integrationDifficulty}
              onChange={(e) => setIntegrationDifficulty(Number(e.target.value))}
              className="bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-lg px-4 py-2 w-full"
            />
          </div>
        </div>

        <textarea
          rows={5}
          required
          placeholder="How has this tool impacted your business workflow?"
          className="w-full bg-white border border-slate-200 dark:bg-white/5 dark:border-white/10 rounded-xl p-4 focus:outline-none focus:ring-2 focus:ring-accent mb-6"
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
        />

        <div className="flex justify-end space-x-4">
          <Link to={`/startups/${startupId}`} className="text-slate-500 hover:text-slate-900 dark:text-white/40 dark:hover:text-white">Cancel</Link>
          <button type="submit" disabled={submitting} className="btn-primary px-8 disabled:opacity-50">
            {submitting ? 'Submitting…' : 'Post Review'}
          </button>
        </div>
      </form>
    </div>
  )
}
