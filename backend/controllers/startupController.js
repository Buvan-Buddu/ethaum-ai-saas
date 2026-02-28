const Startup = require('../models/Startup');
const { generateStartupReportPdf } = require('../services/pdfService');

exports.getAllStartups = async (req, res, next) => {
    try {
        const search = String(req.query.search || '').trim();
        let query = {};
        if (search) {
            query = {
                $or: [
                    { name: { $regex: search, $options: 'i' } },
                    { category: { $regex: search, $options: 'i' } }
                ]
            };
        }

        const startups = await Startup.find(query).sort({ score: -1, createdAt: -1 });
        res.json(startups);
    } catch (err) {
        next(err);
    }
};

exports.getStartupById = async (req, res, next) => {
    try {
        const { id } = req.params;
        const startup = await Startup.findById(id);
        if (!startup) {
            const e = new Error('Startup not found');
            e.status = 404;
            e.expose = true;
            throw e;
        }

        // Mocked empty reviews structure to match frontend expectations
        res.json({ ...startup.toJSON(), reviews: [] });
    } catch (err) {
        next(err);
    }
};

exports.createStartup = async (req, res, next) => {
    try {
        const startup = new Startup({
            name: req.body.name,
            description: req.body.description,
            logo_url: req.body.logo_url || null,
            category: req.body.category,
            arr_range: req.body.arr_range,
            vision: req.body.vision ?? 50,
            execution: req.body.execution ?? 50,
            engagement_score: req.body.engagement_score ?? 50,
            score: Math.floor(Math.random() * 100), // simplistic score logic
            badge: 'Challenger'
        });
        const created = await startup.save();
        res.status(201).json(created);
    } catch (err) {
        next(err);
    }
};

exports.updateStartup = async (req, res, next) => {
    try {
        const { id } = req.params;
        const fieldsToUpdate = {};
        for (const key of ['name', 'description', 'logo_url', 'category', 'arr_range', 'vision', 'execution', 'engagement_score']) {
            if (Object.prototype.hasOwnProperty.call(req.body, key)) {
                fieldsToUpdate[key] = req.body[key] === '' ? null : req.body[key];
            }
        }

        const updated = await Startup.findByIdAndUpdate(id, fieldsToUpdate, { new: true });
        if (!updated) {
            const e = new Error('Startup not found');
            e.status = 404;
            e.expose = true;
            throw e;
        }
        res.json(updated);
    } catch (err) {
        next(err);
    }
};

exports.deleteStartup = async (req, res, next) => {
    try {
        const { id } = req.params;
        const deleted = await Startup.findByIdAndDelete(id);
        if (!deleted) {
            const e = new Error('Startup not found');
            e.status = 404;
            e.expose = true;
            throw e;
        }
        res.status(204).send();
    } catch (err) {
        next(err);
    }
};

exports.upvoteStartup = async (req, res, next) => {
    try {
        const { id } = req.params;
        const updated = await Startup.findByIdAndUpdate(id, { $inc: { upvotes: 1 } }, { new: true });
        if (!updated) {
            const e = new Error('Startup not found');
            e.status = 404;
            e.expose = true;
            throw e;
        }
        res.json(updated);
    } catch (err) {
        next(err);
    }
};

exports.downloadStartupReport = async (req, res, next) => {
    try {
        const { id } = req.params;
        const startup = await Startup.findById(id);
        if (!startup) {
            const e = new Error('Startup not found');
            e.status = 404;
            e.expose = true;
            throw e;
        }

        const bytes = await generateStartupReportPdf({ startup: startup.toJSON(), avgRating: startup.avg_rating });
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Disposition', `attachment; filename="${startup.name.replace(/[^a-z0-9\-_.]+/gi, '_')}_EthAum_Report.pdf"`);
        res.send(Buffer.from(bytes));
    } catch (err) {
        next(err);
    }
};
