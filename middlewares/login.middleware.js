export const loginMiddleware = (req, res, next) => {

    const allowed = true;

    if (allowed) {
        next();
    } else {
        res.status(401).json({ error: 'Unauthorized' });
    }

};