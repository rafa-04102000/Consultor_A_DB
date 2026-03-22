import express from 'express';
import config from './config.js';
import cors from 'cors';
import querysRoute from './routes/queryRoute.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('port', config.port);

app.use('/querys', querysRoute);

app.get('/healt', (req, res) => {
    res.send(`Welcome to the API For Querys in port ${config.port}`);
});

export default app;