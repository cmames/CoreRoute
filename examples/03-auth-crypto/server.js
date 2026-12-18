import crypto from 'node:crypto';
import { CoreRoute } from 'coreroute';

const router = new CoreRoute();
const SECRET = process.env.AUTH_SECRET || 'dev-secret-change-in-production';

/**
 * Encodes a payload object into a signed base64url token using node:crypto.
 *
 * @param {Record<string, unknown>} payload - Data to embed in the token.
 * @returns {string} Signed token string.
 */
function signToken(payload) {
    const data = Buffer.from(JSON.stringify(payload)).toString('base64url');
    const signature = crypto
        .createHmac('sha256', SECRET)
        .update(data)
        .digest('base64url');
    return `${data}.${signature}`;
}

/**
 * Verifies a signed token in constant time using crypto.timingSafeEqual.
 *
 * @param {string} token - Raw token string from the Authorization header.
 * @returns {Record<string, unknown> | null} Decoded payload or null if invalid.
 */
function verifyToken(token) {
    const [data, signature] = token.split('.');
    if (!data || !signature) return null;

    const expected = crypto
        .createHmac('sha256', SECRET)
        .update(data)
        .digest('base64url');

    const sigBuf = Buffer.from(signature);
    const expBuf = Buffer.from(expected);
    if (sigBuf.length !== expBuf.length) return null;
    if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;

    const payload = JSON.parse(Buffer.from(data, 'base64url').toString('utf8'));
    if (payload.exp && Date.now() > payload.exp) return null;
    return payload;
}

/**
 * Guard middleware validating the Bearer token signed with node:crypto.
 */
const requireAuth = (req, res) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    const payload = verifyToken(token);

    if (!payload) {
        res.status(401).json({ error: 'Invalid or expired token' });
        return false;
    }

    req.payload = payload;
    return true;
};

router.serveStaticFiles('./public');

router.post('/api/login', CoreRoute.parseJson(), (req, res) => {
    const role = req.body?.role === 'admin' ? 'admin' : 'user';
    const token = signToken({
        sub: req.body?.username || 'alice',
        role,
        exp: Date.now() + 3600 * 1000
    });
    res.status(200).json({ token });
});

router.get('/api/me', requireAuth, (req, res) => {
    res.status(200).json({ user: req.payload });
});

router.listen(3000, () => {
    console.log('node:crypto auth example running at http://localhost:3000');
});
