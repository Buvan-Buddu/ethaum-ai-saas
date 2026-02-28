const express = require('express');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

let startups = [
    {
        id: 's1',
        name: 'NeuralScale',
        description: 'Autonomous AI infrastructure optimization for cloud-native apps.',
        logo: 'https://images.unsplash.com/photo-1675271591211-126ad94e495d?auto=format&fit=crop&q=80&w=100',
        category: 'Infrastructure',
        upvotes: 842,
        score: 94,
        badge: 'Leader',
        arr_range: '$10M-$20M',
        vision: 92,
        execution: 88,
        engagement_score: 85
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
        arr_range: '$5M-$10M',
        vision: 85,
        execution: 65,
        engagement_score: 72
    }
];

const calculateScore = (startup) => {
    const ratingWeight = 0.35;
    const arrWeight = 0.2;
    const engagementWeight = 0.2;
    const avgRating = 4.5;
    const arrMap = { '$1M - $5M': 30, '$5M - $10M': 60, '$10M - $20M': 80, '$20M - $50M': 95, '$50M+': 100 };
    const arrVal = arrMap[startup.arr_range] || 50;
    const score = (startup.upvotes * 0.05) + (avgRating * 20 * ratingWeight) + (arrVal * arrWeight) + (startup.engagement_score * engagementWeight);
    return Math.min(Math.round(score), 100);
};

app.get('/api/startups', (req, res) => res.json(startups));
app.post('/api/startups', (req, res) => {
    const newStartup = { id: uuidv4(), upvotes: 0, engagement_score: 50, vision: 60, execution: 50, ...req.body };
    newStartup.score = calculateScore(newStartup);
    newStartup.badge = newStartup.score > 85 ? 'Leader' : (newStartup.score > 60 ? 'Visionary' : 'Challenger');
    startups.push(newStartup);
    res.status(201).json(newStartup);
});

app.post('/api/startups/:id/upvote', (req, res) => {
    const startup = startups.find(s => s.id === req.params.id);
    if (startup) {
        startup.upvotes += 1;
        startup.score = calculateScore(startup);
        res.json(startup);
    } else {
        res.status(404).json({ error: 'Not found' });
    }
});

app.post('/api/matchmaking', (req, res) => {
    const matches = startups.slice(0, 3).map(s => ({ ...s, match_score: Math.floor(Math.random() * 20) + 80 }));
    res.json(matches);
});

app.listen(port, () => console.log(`EthAum.ai API running at http://localhost:${port}`));
