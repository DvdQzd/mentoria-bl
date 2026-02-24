import express from 'express';
import consolasRouter from './routers/consolas.router.js';
import authRouter from './routers/auth.router.js';

const app = express();

app.use(express.json());
app.use('/api/consolas', consolasRouter);
app.use('/api/auth', authRouter);

app.get('/', (req, res) => {
    res.send('Hello, World!');
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

