import { getAccessToken } from './auth'

const API_BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api'

async function apiFetch(path, { method = 'GET', headers, body, auth = false } = {}) {
    const finalHeaders = { ...(headers || {}) }

    if (auth) {
        const token = await getAccessToken()
        if (token) finalHeaders.Authorization = `Bearer ${token}`
    }

    const res = await fetch(`${API_BASE}${path}`, {
        method,
        headers: finalHeaders,
        body,
    })

    if (res.status === 204) return null

    const contentType = res.headers.get('content-type') || ''
    const isJson = contentType.includes('application/json')
    const payload = isJson ? await res.json() : await res.text()

    if (!res.ok) {
        const message = isJson ? payload?.error || 'Request failed' : 'Request failed'
        const err = new Error(message)
        err.status = res.status
        err.details = isJson ? payload?.details : undefined
        throw err
    }

    return payload
}

export function fetchStartups({ search } = {}) {
    const qs = search ? `?search=${encodeURIComponent(search)}` : ''
    return apiFetch(`/startups${qs}`)
}

export function fetchStartupById(id) {
    return apiFetch(`/startups/${id}`)
}

export function createStartup(data) {
    return apiFetch('/startups', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
}

export function upvoteStartup(id) {
    return apiFetch(`/startups/${id}/upvote`, { method: 'POST' })
}

export function downloadStartupReportUrl(id) {
    return `${API_BASE}/startups/${id}/report.pdf`
}

export function fetchReviewsByStartup(startupId) {
    return apiFetch(`/reviews/startup/${startupId}`)
}

export function addReview(data) {
    return apiFetch('/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
}

export function runMatchmaking(data) {
    return apiFetch('/matchmaking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
    })
}

export function fetchAnalyticsSummary() {
    return apiFetch('/analytics/summary', { auth: true })
}

