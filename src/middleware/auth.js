import jwt from 'jsonwebtoken';

const authMiddleware = (req, res, next) => {
    try {
        console.log("Header:", authHeader);
console.log("Token:", token);
console.log("JWT_SECRET:", process.env.JWT_SECRET);
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({ message: 'No token provided' });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
            // console.log("Decoded Token:", decoded); // Debugging line
        req.user = decoded;
        next();

    } catch (err) {
        return res.status(401).json({ message: 'Invalid token' });
    }
};

export default authMiddleware;