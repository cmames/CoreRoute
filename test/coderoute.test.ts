import { describe, test, expect, beforeAll, afterAll, beforeEach, afterEach, jest } from '@jest/globals';
import * as http from 'http';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { CoreRoute, CoreRouteRequestHandler, RouteGroup } from '../src/core-route.js';
import { MimeTypes } from '../src/mime-type.js';

interface TestResponse {
    status: number;
    headers: http.IncomingHttpHeaders;
    body: string;
}

/**
 * Helper HTTP natif sans dépendance externe pour tester le serveur CoreRoute.
 */
function request(
    port: number,
    options: {
        method?: string;
        path?: string;
        headers?: http.OutgoingHttpHeaders;
        body?: string;
    } = {}
): Promise<TestResponse> {
    return new Promise((resolve, reject) => {
        const req = http.request(
            {
                hostname: '127.0.0.1',
                port,
                method: options.method ?? 'GET',
                path: options.path ?? '/',
                headers: options.headers
            },
            (res) => {
                const chunks: Buffer[] = [];
                res.on('data', (chunk) => chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)));
                res.on('end', () => {
                    resolve({
                        status: res.statusCode ?? 0,
                        headers: res.headers,
                        body: Buffer.concat(chunks).toString('utf8')
                    });
                });
            }
        );

        req.on('error', reject);

        if (options.body !== undefined) {
            req.write(options.body);
        }
        req.end();
    });
}

function startServer(router: CoreRoute): Promise<number> {
    return new Promise((resolve) => {
        router.listen(0, () => {
            const server = router.getServerInstance();
            const address = server?.address();
            if (address && typeof address === 'object') {
                resolve(address.port);
            } else {
                resolve(0);
            }
        });
    });
}

describe('CoreRoute', () => {
    let router: CoreRoute;
    let port: number;
    let staticDir: string;

    beforeAll(() => {
        // Création d'un dossier statique temporaire pour les tests
        staticDir = fs.mkdtempSync(path.join(os.tmpdir(), 'coreroute-test-'));
        fs.writeFileSync(path.join(staticDir, 'index.html'), '<h1>Home</h1>', 'utf8');
        fs.writeFileSync(path.join(staticDir, 'hello.txt'), 'Hello Static', 'utf8');
        fs.writeFileSync(path.join(staticDir, '.env'), 'SECRET=123', 'utf8');
        fs.mkdirSync(path.join(staticDir, 'sub'));
        fs.writeFileSync(path.join(staticDir, 'sub', 'page.html'), '<p>Sub</p>', 'utf8');
    });

    afterAll(() => {
        fs.rmSync(staticDir, { recursive: true, force: true });
    });

    beforeEach(async () => {
        router = new CoreRoute();
        jest.spyOn(console, 'log').mockImplementation(() => undefined);
        jest.spyOn(console, 'error').mockImplementation(() => undefined);
        port = await startServer(router);
    });

    afterEach((done) => {
        jest.restoreAllMocks();
        const server = router.getServerInstance();
        if (server && server.listening) {
            server.close(() => done());
        } else {
            done();
        }
    });

    describe('Méthodes HTTP standard', () => {
        test('GET, POST, PUT, DELETE, PATCH et ALL', async () => {
            router.get('/item', (_req, res) => res.status(200).send('GET'));
            router.post('/item', (_req, res) => res.status(201).send('POST'));
            router.put('/item', (_req, res) => res.status(200).send('PUT'));
            router.delete('/item', (_req, res) => res.status(200).send('DELETE'));
            router.patch('/item', (_req, res) => res.status(200).send('PATCH'));
            router.all('/any', (req, res) => res.status(200).send(`ALL:${req.method}`));

            expect((await request(port, { method: 'GET', path: '/item' })).body).toBe('GET');
            expect((await request(port, { method: 'POST', path: '/item' })).status).toBe(201);
            expect((await request(port, { method: 'PUT', path: '/item' })).body).toBe('PUT');
            expect((await request(port, { method: 'DELETE', path: '/item' })).body).toBe('DELETE');
            expect((await request(port, { method: 'PATCH', path: '/item' })).body).toBe('PATCH');
            expect((await request(port, { method: 'GET', path: '/any' })).body).toBe('ALL:GET');
            expect((await request(port, { method: 'POST', path: '/any' })).body).toBe('ALL:POST');
        });

        test('lève une erreur si aucun handler n’est fourni', () => {
            expect(() => router.get('/empty')).toThrow('At least one handler is required');
        });
    });

    describe('Paramètres dynamiques et query strings', () => {
        test('extrait req.params sur les routes dynamiques', async () => {
            router.get('/users/:userId/posts/:postId', (req, res) => {
                res.status(200).json(req.params);
            });

            const res = await request(port, { path: '/users/42/posts/99' });
            expect(res.status).toBe(200);
            expect(JSON.parse(res.body)).toEqual({ userId: '42', postId: '99' });
        });

        test('extrait req.query (clés simples et répétées)', async () => {
            router.get('/search', (req, res) => {
                res.status(200).json(req.query);
            });

            const res = await request(port, { path: '/search?q=node&tag=ts&tag=esm&tag=zero' });
            expect(res.status).toBe(200);
            expect(JSON.parse(res.body)).toEqual({
                q: 'node',
                tag: ['ts', 'esm', 'zero']
            });
        });
    });

    describe('Handlers séquentiels et req.payload', () => {
        test('transmet req.payload au contrôleur final quand les gardes retournent true', async () => {
            const authGuard: CoreRouteRequestHandler = (req) => {
                req.payload = { userId: 7, role: 'admin' };
                return true;
            };

            router.get('/profile', authGuard, (req, res) => {
                res.status(200).json({ payload: req.payload });
            });

            const res = await request(port, { path: '/profile' });
            expect(res.status).toBe(200);
            expect(JSON.parse(res.body)).toEqual({ payload: { userId: 7, role: 'admin' } });
        });

        test('interrompt la chaîne si un garde retourne false', async () => {
            const controller = jest.fn<CoreRouteRequestHandler>((_req, res) => res.status(200).send('OK'));
            const blockGuard: CoreRouteRequestHandler = (_req, res) => {
                res.status(401).json({ error: 'Unauthorized' });
                return false;
            };

            router.get('/secret', blockGuard, controller);

            const res = await request(port, { path: '/secret' });
            expect(res.status).toBe(401);
            expect(controller).not.toHaveBeenCalled();
        });
    });

    describe('Regroupement de routes (group)', () => {
        test('normalise les slashs et hérite les gardes sur les groupes imbriqués', async () => {
            const g1: CoreRouteRequestHandler = (req) => {
                req.payload = { trace: ['g1'] };
                return true;
            };
            const g2: CoreRouteRequestHandler = (req) => {
                const trace = (req.payload?.trace as string[]) ?? [];
                req.payload = { trace: [...trace, 'g2'] };
                return true;
            };

            router.group('/api/admin/', g1, (admin: RouteGroup) => {
                admin.get('/', (req, res) => res.json(req.payload));
                admin.group('settings', g2, (settings: RouteGroup) => {
                    settings.get('/info', (req, res) => res.json(req.payload));
                });
            });

            const r1 = await request(port, { path: '/api/admin' });
            expect(JSON.parse(r1.body)).toEqual({ trace: ['g1'] });

            const r2 = await request(port, { path: '/api/admin/settings/info' });
            expect(JSON.parse(r2.body)).toEqual({ trace: ['g1', 'g2'] });
        });
    });

    describe('CoreRoute.parseJson()', () => {
        test('parse un JSON valide et le place dans req.body', async () => {
            router.post('/json', CoreRoute.parseJson(), (req, res) => {
                res.status(201).json({ received: req.body });
            });

            const res = await request(port, {
                method: 'POST',
                path: '/json',
                headers: { 'Content-Type': 'application/json; charset=utf-8' },
                body: JSON.stringify({ name: 'CoreRoute' })
            });
            expect(res.status).toBe(201);
            expect(JSON.parse(res.body)).toEqual({ received: { name: 'CoreRoute' } });
        });

        test('laisse req.body à undefined si le corps JSON est vide', async () => {
            router.post('/json-empty', CoreRoute.parseJson(), (req, res) => {
                res.status(200).json({ hasBody: req.body !== undefined });
            });

            const res = await request(port, {
                method: 'POST',
                path: '/json-empty',
                headers: { 'Content-Type': 'application/json' }
            });
            expect(res.status).toBe(200);
            expect(JSON.parse(res.body)).toEqual({ hasBody: false });
        });

        test('retourne 415 si Content-Type n’est pas application/json', async () => {
            router.post('/json', CoreRoute.parseJson(), (_req, res) => res.status(200).send('OK'));

            const res = await request(port, {
                method: 'POST',
                path: '/json',
                headers: { 'Content-Type': 'text/plain' },
                body: 'hello'
            });
            expect(res.status).toBe(415);
        });

        test('retourne 400 si le JSON est invalide', async () => {
            router.post('/json', CoreRoute.parseJson(), (_req, res) => res.status(200).send('OK'));

            const res = await request(port, {
                method: 'POST',
                path: '/json',
                headers: { 'Content-Type': 'application/json' },
                body: '{invalid-json'
            });
            expect(res.status).toBe(400);
        });

        test('retourne 413 si le payload dépasse maxBytes', async () => {
            router.post('/json-small', CoreRoute.parseJson({ maxBytes: 10 }), (_req, res) => {
                res.status(200).send('OK');
            });

            const res = await request(port, {
                method: 'POST',
                path: '/json-small',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ data: 'trop grand pour 10 octets' })
            });
            expect(res.status).toBe(413);
        });
    });

    describe('CoreRouteResponse', () => {
        test('supporte redirect(), type(), set(), send() et end()', async () => {
            router.get('/go', (_req, res) => res.redirect('/dest', 301));
            router.get('/custom', (_req, res) => {
                res.status(202).set('X-Test', 'ok').type('html').send('<p>Hi</p>');
            });
            router.get('/done', (_req, res) => res.status(204).end());

            const r1 = await request(port, { path: '/go' });
            expect(r1.status).toBe(301);
            expect(r1.headers.location).toBe('/dest');

            const r2 = await request(port, { path: '/custom' });
            expect(r2.status).toBe(202);
            expect(r2.headers['x-test']).toBe('ok');

            const r3 = await request(port, { path: '/done' });
            expect(r3.status).toBe(204);
        });
    });

    describe('Hooks globaux onError et onNotFound', () => {
        test('appelle onNotFound pour les routes inexistantes', async () => {
            router.onNotFound((req, res) => {
                res.status(404).json({ custom: true, url: req.url });
            });

            const res = await request(port, { path: '/does-not-exist' });
            expect(res.status).toBe(404);
            expect(JSON.parse(res.body)).toEqual({ custom: true, url: '/does-not-exist' });
        });

        test('appelle onError sur une erreur synchrone ou asynchrone', async () => {
            router.onError((err, _req, res) => {
                const msg = err instanceof Error ? err.message : 'unknown';
                res.status(500).json({ caught: msg });
            });

            router.get('/sync-err', () => {
                throw new Error('boom sync');
            });
            router.get('/async-err', async () => {
                throw new Error('boom async');
            });

            const r1 = await request(port, { path: '/sync-err' });
            expect(r1.status).toBe(500);
            expect(JSON.parse(r1.body)).toEqual({ caught: 'boom sync' });

            const r2 = await request(port, { path: '/async-err' });
            expect(r2.status).toBe(500);
            expect(JSON.parse(r2.body)).toEqual({ caught: 'boom async' });
        });

        test('masque le détail interne par défaut si onError n’est pas défini', async () => {
            router.get('/fail', () => {
                throw new Error('secret database password');
            });

            const res = await request(port, { path: '/fail' });
            expect(res.status).toBe(500);
            expect(res.body).toBe('Internal Server Error');
        });
    });

    describe('CORS', () => {
        test('répond 204 sur OPTIONS et permet getCors/setCors', async () => {
            router.setCors({
                'Access-Control-Allow-Origin': 'https://example.com',
                'Access-Control-Allow-Methods': 'GET'
            });
            expect(router.getCors()['Access-Control-Allow-Origin']).toBe('https://example.com');

            const res = await request(port, { method: 'OPTIONS', path: '/anything' });
            expect(res.status).toBe(204);
            expect(res.headers['access-control-allow-origin']).toBe('https://example.com');
        });
    });

    describe('Fichiers statiques, sécurité et cache conditionnel', () => {
        beforeEach(() => {
            router.serveStaticFiles(staticDir);
        });

        test('sert index.html et les fichiers classiques', async () => {
            const root = await request(port, { path: '/' });
            expect(root.status).toBe(200);
            expect(root.body).toBe('<h1>Home</h1>');

            const file = await request(port, { path: '/hello.txt?v=1' });
            expect(file.status).toBe(200);
            expect(file.body).toBe('Hello Static');
            expect(file.headers.etag).toBeDefined();
            expect(file.headers['last-modified']).toBeDefined();
        });

        test('renvoie 304 Not Modified via If-None-Match et If-Modified-Since', async () => {
            const first = await request(port, { path: '/hello.txt' });
            const etag = first.headers.etag as string;
            const lastModified = first.headers['last-modified'] as string;

            const byEtag = await request(port, {
                path: '/hello.txt',
                headers: { 'If-None-Match': etag }
            });
            expect(byEtag.status).toBe(304);
            expect(byEtag.body).toBe('');

            const byDate = await request(port, {
                path: '/hello.txt',
                headers: { 'If-Modified-Since': lastModified }
            });
            expect(byDate.status).toBe(304);
        });

        test('bloque les dotfiles (.env) avec 403', async () => {
            const res = await request(port, { path: '/.env' });
            expect(res.status).toBe(403);
        });

        test('bloque les tentatives de Path Traversal avec 403', async () => {
            const res = await request(port, { path: '/%2e%2e/%2e%2e/etc/passwd' });
            expect(res.status).toBe(403);
        });

        test('bloque les octets nuls (%00) avec 400', async () => {
            const res = await request(port, { path: '/hello.txt%00.png' });
            expect(res.status).toBe(400);
        });
    });

    describe('Sécurité, Range et validation', () => {
        beforeEach(() => {
            router.serveStaticFiles(staticDir);
        });

        test('lève une erreur si un nom de paramètre de route est invalide', () => {
            expect(() => router.get('/users/:user-id', (_req, res) => res.end())).toThrow(
                'Invalid route parameter name'
            );
        });

        test('normalise le point initial dans MimeTypes / res.type()', async () => {
            router.get('/type-dot', (_req, res) => res.type('.json').send('{"ok":true}'));
            const res = await request(port, { path: '/type-dot' });
            expect(res.headers['content-type']).toBe('application/json');
        });

        test('crée req.params et req.query sans prototype (anti Prototype Pollution)', async () => {
            router.get('/proto/:id', (req, res) => {
                res.json({
                    paramsNullProto: Object.getPrototypeOf(req.params) === null,
                    queryNullProto: Object.getPrototypeOf(req.query) === null,
                    hasOwn: Object.hasOwn(req.query, '__proto__')
                });
            });

            const res = await request(port, { path: '/proto/1?__proto__=polluted' });
            expect(JSON.parse(res.body)).toEqual({
                paramsNullProto: true,
                queryNullProto: true,
                hasOwn: true
            });
        });

        test('envoie X-Content-Type-Options: nosniff sur les réponses', async () => {
            router.get('/api/nosniff', (_req, res) => res.json({ ok: true }));

            const apiRes = await request(port, { path: '/api/nosniff' });
            expect(apiRes.headers['x-content-type-options']).toBe('nosniff');

            const staticRes = await request(port, { path: '/hello.txt' });
            expect(staticRes.headers['x-content-type-options']).toBe('nosniff');
        });

        test('supporte les requêtes Range (206 Partial Content) et rejette les plages invalides (416)', async () => {
            const partial = await request(port, {
                path: '/hello.txt',
                headers: { Range: 'bytes=0-4' }
            });
            expect(partial.status).toBe(206);
            expect(partial.headers['accept-ranges']).toBe('bytes');
            expect(partial.headers['content-range']).toBe('bytes 0-4/12');
            expect(partial.body).toBe('Hello');

            const invalid = await request(port, {
                path: '/hello.txt',
                headers: { Range: 'bytes=999-1000' }
            });
            expect(invalid.status).toBe(416);
        });

        test('bloque les liens symboliques sortant du dossier statique (403)', async () => {
            const outsideFile = path.join(os.tmpdir(), 'coreroute-outside-secret.txt');
            const symlinkPath = path.join(staticDir, 'escape-link.txt');
            fs.writeFileSync(outsideFile, 'TOP SECRET', 'utf8');
            try {
                fs.symlinkSync(outsideFile, symlinkPath);
                const res = await request(port, { path: '/escape-link.txt' });
                expect(res.status).toBe(403);
            } finally {
                if (fs.existsSync(symlinkPath)) fs.unlinkSync(symlinkPath);
                if (fs.existsSync(outsideFile)) fs.unlinkSync(outsideFile);
            }
        });

        test('rejette les caractères de contrôle (CRLF) dans res.redirect()', async () => {
            router.onError((err, _req, res) => {
                res.status(500).json({ error: err instanceof Error ? err.message : 'err' });
            });
            router.get('/bad-redirect', (_req, res) => {
                res.redirect('/ok\r\nSet-Cookie: hacked=1');
            });

            const res = await request(port, { path: '/bad-redirect' });
            expect(res.status).toBe(500);
            expect(JSON.parse(res.body).error).toContain('control characters');
        });

        test('configure les timeouts Slowloris par défaut dans listen()', () => {
            const server = router.getServerInstance();
            expect(server?.headersTimeout).toBe(10_000);
            expect(server?.requestTimeout).toBe(30_000);
            expect(server?.keepAliveTimeout).toBe(5_000);
        });

        test('ferme proprement le serveur avec await router.close()', async () => {
            await expect(router.close()).resolves.toBeUndefined();
            expect(router.getServerInstance()).toBeNull();
        });
    });

    describe('Correctifs 1.9.0 (sécurité, guards, CORS et statiques)', () => {
        beforeEach(() => {
            router.serveStaticFiles(staticDir);
        });

        test('rejette les URL commençant par // avec 400', async () => {
            router.get('/admin', (_req, res) => res.status(200).send('SECRET'));

            const res = await request(port, { path: '//evil.com/admin' });
            expect(res.status).toBe(400);
        });

        test('rejette un Content-Type trompeur dans parseJson() avec 415', async () => {
            router.post('/json-strict', CoreRoute.parseJson(), (_req, res) => {
                res.status(200).send('OK');
            });

            const res = await request(port, {
                method: 'POST',
                path: '/json-strict',
                headers: { 'Content-Type': 'text/plain; x=application/json' },
                body: '{"a":1}'
            });
            expect(res.status).toBe(415);
        });

        test('renvoie 500 si un garde retourne false sans envoyer de réponse', async () => {
            const controller = jest.fn<CoreRouteRequestHandler>((_req, res) => res.status(200).send('OK'));
            const silentGuard: CoreRouteRequestHandler = () => false;

            router.get('/silent-guard', silentGuard, controller);

            const res = await request(port, { path: '/silent-guard' });
            expect(res.status).toBe(500);
            expect(controller).not.toHaveBeenCalled();
            expect(console.error).toHaveBeenCalled();
        });

        test('gère un tableau d’origines dans setCors() avec Vary: Origin', async () => {
            router.setCors({
                'Access-Control-Allow-Origin': ['https://app.example.com', 'https://admin.example.com'],
                'Access-Control-Allow-Methods': 'GET, POST'
            });
            router.get('/cors-test', (_req, res) => res.status(200).send('OK'));

            const allowed = await request(port, {
                path: '/cors-test',
                headers: { Origin: 'https://admin.example.com' }
            });
            expect(allowed.status).toBe(200);
            expect(allowed.headers['access-control-allow-origin']).toBe('https://admin.example.com');
            expect(allowed.headers['vary']).toBe('Origin');

            const disallowed = await request(port, {
                path: '/cors-test',
                headers: { Origin: 'https://evil.example.com' }
            });
            expect(disallowed.status).toBe(200);
            expect(disallowed.headers['access-control-allow-origin']).toBeUndefined();
            expect(disallowed.headers['vary']).toBe('Origin');
        });

        test('limite les fichiers statiques à GET et HEAD (405 sinon)', async () => {
            const getRes = await request(port, { method: 'GET', path: '/hello.txt' });
            expect(getRes.status).toBe(200);

            const headRes = await request(port, { method: 'HEAD', path: '/hello.txt' });
            expect(headRes.status).toBe(200);
            expect(headRes.body).toBe('');

            const postRes = await request(port, { method: 'POST', path: '/hello.txt' });
            expect(postRes.status).toBe(405);
            expect(postRes.headers['allow']).toBe('GET, HEAD');

            const deleteRes = await request(port, { method: 'DELETE', path: '/hello.txt' });
            expect(deleteRes.status).toBe(405);
            expect(deleteRes.headers['allow']).toBe('GET, HEAD');
        });

        test('sert un fichier statique existant même si une route dynamique POST /:page matche le chemin', async () => {
            router.post('/:page', (req, res) => res.status(201).send(`POST:${req.params.page}`));

            const staticRes = await request(port, { method: 'GET', path: '/hello.txt' });
            expect(staticRes.status).toBe(200);
            expect(staticRes.body).toBe('Hello Static');

            const missingRes = await request(port, { method: 'GET', path: '/inexistant' });
            expect(missingRes.status).toBe(405);
            expect(missingRes.headers['allow']).toContain('POST');
        });

        test('journalise l’erreur si elle survient après l’envoi des en-têtes', async () => {
            router.get('/post-header-err', (_req, res) => {
                res.status(200).send('partial');
                throw new Error('boom after headers');
            });

            const res = await request(port, { path: '/post-header-err' });
            expect(res.status).toBe(200);
            expect(console.error).toHaveBeenCalled();
        });
        
        test('retourne 404 sur POST vers une route inexistante même avec serveStaticFiles actif', async () => {
            const res = await request(port, { method: 'POST', path: '/api/inexistant' });
            expect(res.status).toBe(404);
        });

        test('renvoie 500 sur une route à un seul handler retournant false sans répondre', async () => {
            router.get('/single-silent', () => false);
            const res = await request(port, { path: '/single-silent' });
            expect(res.status).toBe(500);
            expect(console.error).toHaveBeenCalled();
        });

        test('ne résout pas les propriétés de Object.prototype dans MimeTypes', () => {
            expect(MimeTypes.getType('file.toString')).toBe('application/octet-stream');
            expect(MimeTypes.getTypeFromExtension('__proto__')).toBeNull();
        });

    });

});
