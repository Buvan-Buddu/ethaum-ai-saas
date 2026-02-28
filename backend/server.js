require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const compression = require('compression');
const morgan = require('morgan');

const env = require('./config/env');
const connectDB = require('./config/db');
const apiRouter = require('./routes/api');
const { optionalAuth } = require('./middleware/auth');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

connectDB();

app.set('trust proxy', 1);

app.use(helmet());
app.use(compression());
app.use(express.json({ limit: '1mb' }));
app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));

const corsOrigins = env.CORS_ORIGIN.split(',').map((s) => s.trim()).filter(Boolean);
app.use(
	cors({
		origin: ['http://localhost:5173', 'http://127.0.0.1:5173'], // Add common React patterns
		methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
		allowedHeaders: ['Content-Type', 'Authorization'],
		credentials: true, // Important if using auth cookies/sessions down the line
	})
);

app.use(optionalAuth);
app.use('/api', apiRouter);

app.use(notFound);
app.use(errorHandler);

app.listen(env.PORT, () => {
	console.log(`[api] EthAum.ai backend listening on :${env.PORT} (${env.NODE_ENV})`);
});
