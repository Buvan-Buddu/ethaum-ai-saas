const mongoose = require('mongoose');

const startupSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    logo_url: { type: String, default: null },
    category: { type: String, required: true },
    arr_range: { type: String, required: true },
    vision: { type: Number, default: 50 },
    execution: { type: Number, default: 50 },
    engagement_score: { type: Number, default: 50 },
    score: { type: Number, default: 0 },
    badge: { type: String, default: 'Challenger' },
    upvotes: { type: Number, default: 0 },
    avg_rating: { type: Number, default: 0 },
}, { timestamps: true });

// Transform _id to id for frontend compatibility
startupSchema.set('toJSON', {
    virtuals: true,
    versionKey: false,
    transform: function (doc, ret) {
        delete ret._id;
    }
});

module.exports = mongoose.model('Startup', startupSchema);
