import express from 'express'; // Crée le serveur et définit les chemins (les routes).
import cors from 'cors'; // Autorise ton application React à parler à ton serveur Node.
import dotenv from 'dotenv'; // Cache tes secrets (mots de passe, ports) pour la sécurité dans le .env pour pas les exposer dans le code.

// Assurez-vous d'installer dotenv : npm install dotenv, cors et express avec npm install express cors et npm install --save-dev @types/express @types/cors pour les types TypeScript

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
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