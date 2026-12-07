module.exports = async (req, res) => {
    // Handle CORS preflight requests
    if (req.method === 'OPTIONS') {
        return res.status(204).end();
    }

    if (req.method !== 'GET') {
        return res.status(405).json({
            error: 'Method not allowed'
        });
    }

    try {
        const {
            startLng,
            startLat,
            destLng,
            destLat,
            profile = 'foot'
        } = req.query;

        // Validate coordinates
        const coordinates = [
            startLng,
            startLat,
            destLng,
            destLat
        ].map(Number);

        if (
            coordinates.some(value => !Number.isFinite(value)) ||
            coordinates[0] < -180 || coordinates[0] > 180 ||
            coordinates[1] < -90 || coordinates[1] > 90 ||
            coordinates[2] < -180 || coordinates[2] > 180 ||
            coordinates[3] < -90 || coordinates[3] > 90
        ) {
            return res.status(400).json({
                error: 'Invalid or missing coordinates'
            });
        }

        // Only allow supported profile names
        if (!['foot', 'driving'].includes(profile)) {
            return res.status(400).json({
                error: 'Invalid routing profile'
            });
        }

        const [lng1, lat1, lng2, lat2] = coordinates;

        const osrmUrl =
            `https://router.project-osrm.org/route/v1/${profile}/` +
            `${lng1},${lat1};${lng2},${lat2}` +
            '?overview=full&geometries=geojson&steps=true&alternatives=true';

        const controller = new AbortController();
        const timeout = setTimeout(() => controller.abort(), 12000);

        try {
            const response = await fetch(osrmUrl, {
                method: 'GET',
                headers: {
                    'User-Agent': 'LPUNavKit/2.0'
                },
                signal: controller.signal
            });

            const body = await response.text();

            res.setHeader('Content-Type', 'application/json');
            res.setHeader('Cache-Control', 'public, max-age=300');

            return res.status(response.status).send(body);

        } finally {
            clearTimeout(timeout);
        }

    } catch (error) {
        console.error('Routing API error:', error.message);

        return res.status(502).json({
            error: 'Routing service unavailable',
            message: 'Unable to calculate the route. Please try again.'
        });
    }
};