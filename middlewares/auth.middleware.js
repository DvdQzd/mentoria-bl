import jwt from 'jsonwebtoken';

export const authMiddleware = (req, res, next) => {
    const authHeader = req.headers['authorization'];
    if (authHeader) {
        const token = authHeader.split(' ')[1];
        if (token) {
            try {
                const decoded = jwt.verify(token, process.env.JWT_SECRET);
                req.user = decoded;
            } catch (err) {
                return res.status(401).json({ error: 'Token inválido' });
            }
            next();
        } else {
            res.status(401).json({ error: 'Token no proporcionado' });
        }
    } else {
        res.status(401).json({ error: 'Authorization header no proporcionado' });
    }
};