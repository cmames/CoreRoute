import { CoreRoute } from 'coreroute';

const router = new CoreRoute();

router.serveStaticFiles('./public');

router.get('/old-page', (_req, res) => {
    res.redirect('/', 301);
});

router.listen(3000, () => {
    console.log('Static & cache example running at http://localhost:3000');
});
