import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ Origines autorisées depuis le .env
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || [];

app.use(cors({
    origin: (origin, callback) => {
        // Autorise les requêtes sans origine (Postman, curl, etc.)
        if (!origin || allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error(`Origine non autorisée : ${origin}`));
        }
    },
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
}));

app.use(express.json());

app.get('/api/test', (req, res) => {
    res.json({ message: 'Assalamu 3aleykum depuis le backend akhi !' });
});

app.listen(PORT, () => {
    console.log(`
🚀 Serveur lancé bebew !
   Local    : http://localhost:${PORT}
   Test API : http://localhost:${PORT}/api/test
  `);
});