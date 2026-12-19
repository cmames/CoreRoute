import jwt from 'jsonwebtoken';
import { CoreRoute } from 'coreroute';

const router = new CoreRoute();
const SECRET = process.env.JWT_SECRET || 'dev-jwt-secret-change-in-production';

/**
 * Guard middleware verifying a standard JWT Bearer token.
 */
const requireJwt = (req, res) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';

    try {
        req.payload = jwt.verify(token, SECRET);
        return true;
    } catch {
        res.status(401).json({ error: 'Invalid or expired JWT' });
        return false;
    }
};

/**
 * Role guard ensuring the authenticated user is an administrator.
 */
const requireAdmin = (req, res) => {
    if (req.payload?.role !== 'admin') {
        res.status(403).json({ error: 'Forbidden: admin role required' });
        return false;
    }
    return true;
};

router.serveStaticFiles('./public');

router.post('/api/login', CoreRoute.parseJson(), (req, res) => {
    const role = req.body?.role === 'admin' ? 'admin' : 'user';
    const token = jwt.sign(
        { sub: req.body?.username || 'alice', role },
        SECRET,
        { expiresIn: '1h' }
    );
    res.status(200).json({ token });
});

// Public route for any authenticated user
router.get('/api/profile', requireJwt, (req, res) => {
    res.status(200).json({ profile: req.payload });
});

// Admin-only group inheriting both sequential guards
router.group('/api/admin', requireJwt, requireAdmin, (admin) => {
    admin.get('/stats', (req, res) => {
        res.status(200).json({
            requestedBy: req.payload.sub,
            activeUsers: 42
        });
    });

    admin.delete('/cache', (_req, res) => {
        res.status(200).json({ cleared: true });
    });
});

router.listen(3000, () => {
    console.log('JWT + group auth example running at http://localhost:3000');
});
