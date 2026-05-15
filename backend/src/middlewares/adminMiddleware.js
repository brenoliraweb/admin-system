export const adminMiddleware = (req, res, next) => {
    if (req.user.role !== "admin") {
        return res.status(403).json({
            success: false,
            statusCode: 403,
            message: 'Acesso negado.'
        });
    };

    next();
};