import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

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