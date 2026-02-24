import express from 'express';
// import { loginMiddleware } from '../middlewares/login.middleware.js';
import { authMiddleware } from '../middlewares/auth.middleware.js';

const router = express.Router();

router.use(authMiddleware);

router.post('/', (req, res) => {
    const body = req.body;
    if (body.nombre && body.marca && body.precio && body.lanzamiento) {
        consolas[Object.keys(consolas).length + 1] = body;
        res.status(201).json({ message: 'Consola agregada correctamente' });
    } else {
        res.status(400).json({ error: 'Faltan campos requeridos' });
    }
});

router.get('/', (req, res) => {
    res.json(consolas);
});

router.get('/:id', (req, res) => {
    const { id } = req.params;
    const consola = consolas[id];
    if (consola) {
        res.json(consola);
    } else {
        res.status(404).json({ error: 'Consola no encontrada' });
    }
});

const consolas = {
    1: {
        "nombre": "PlayStation 5",
        "marca": "Sony",
        "precio": 499.99,
        "lanzamiento": "2020-11-12"
    },
    2: {
        "nombre": "Xbox Series X",
        "marca": "Microsoft",
        "precio": 499.99,
        "lanzamiento": "2020-11-10"
    },
    3: {
        "nombre": "Nintendo Switch",
        "marca": "Nintendo",
        "precio": 299.99,
        "lanzamiento": "2017-03-03"
    }
};

export default router;