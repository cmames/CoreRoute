import { CoreRoute } from 'coreroute';

const router = new CoreRoute();
const items = [{ id: 1, name: 'Keyboard' }];
let nextId = 2;

router.serveStaticFiles('./public');

router.onError((err, _req, res) => {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
});

router.onNotFound((req, res) => {
    res.status(404).json({ error: `Route ${req.url} not found` });
});

router.get('/api/items', (_req, res) => {
    res.status(200).json({ items });
});

router.post('/api/items', CoreRoute.parseJson({ maxBytes: 1024 * 64 }), (req, res) => {
    if (!req.body?.name) {
        res.status(400).json({ error: 'Field "name" is required' });
        return;
    }
    const item = { id: nextId++, name: String(req.body.name) };
    items.push(item);
    res.status(201).json(item);
});

router.delete('/api/items/:id', (req, res) => {
    const id = Number(req.params.id);
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) {
        res.status(404).json({ error: 'Item not found' });
        return;
    }
    items.splice(index, 1);
    res.status(200).json({ deleted: id });
});

router.listen(3000, () => {
    console.log('Simple API example running at http://localhost:3000');
});
