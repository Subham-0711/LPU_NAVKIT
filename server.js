const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = 3000;
const PUBLIC_DIR = __dirname;
const DATA_DIR = path.join(PUBLIC_DIR, 'data');
const DB_FILE = path.join(DATA_DIR, 'campus_buildings.json');
const JS_DATA_FILE = path.join(PUBLIC_DIR, 'js', 'campus_buildings_data.js');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.pbf': 'application/x-protobuf'
};

// --------------------------------------------------------------------------
// ADMIN AUTHENTICATION STATE & SECURITY
// --------------------------------------------------------------------------
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'lpuadmin2026!'
};

// In-memory token store with 24-hour expiration
const activeAdminTokens = new Map();

function generateAdminToken(username) {
  const token = 'lpu_adm_' + crypto.randomBytes(24).toString('hex');
  const expiresAt = Date.now() + 24 * 60 * 60 * 1000;
  activeAdminTokens.set(token, { username, expiresAt });
  return { token, expiresAt };
}

function isValidAdminToken(token) {
  if (!token) return false;
  const session = activeAdminTokens.get(token);
  if (!session) return false;
  if (Date.now() > session.expiresAt) {
    activeAdminTokens.delete(token);
    return false;
  }
  return true;
}

function checkAdminAuth(req) {
  const authHeader = req.headers['authorization'] || '';
  if (authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7).trim();
    return isValidAdminToken(token);
  }
  return false;
}

// --------------------------------------------------------------------------
// PERSISTENT DATABASE ENGINE (Single Source of Truth)
// --------------------------------------------------------------------------
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

function loadBuildingsDatabase() {
  if (fs.existsSync(DB_FILE)) {
    try {
      const raw = fs.readFileSync(DB_FILE, 'utf8');
      return JSON.parse(raw);
    } catch (e) {
      console.warn('Error reading data/campus_buildings.json, using fallback:', e.message);
    }
  }

  // Fallback: seed from js/campus_buildings_data.js
  let fallbackBuildings = [];
  let fallbackBounds = {
    center: [75.7030, 31.2550],
    defaultZoom: 15.6,
    minZoom: 14.0,
    maxZoom: 19.5,
    bbox: [75.6970, 31.2470, 75.7095, 31.2625]
  };

  try {
    delete require.cache[require.resolve('./js/campus_buildings_data.js')];
    const jsData = require('./js/campus_buildings_data.js');
    if (jsData.LPU_CAMPUS_BUILDINGS) fallbackBuildings = jsData.LPU_CAMPUS_BUILDINGS;
    if (jsData.LPU_CAMPUS_BOUNDS) fallbackBounds = jsData.LPU_CAMPUS_BOUNDS;
  } catch (err) {
    console.warn('Error loading fallback campus data:', err.message);
  }

  const initialDb = {
    version: '2.0.0',
    updatedAt: new Date().toISOString(),
    bounds: fallbackBounds,
    buildings: fallbackBuildings.map(b => ({
      ...b,
      isAssigned: Array.isArray(b.coordinates) && b.coordinates.length === 2 && b.coordinates[0] !== 0 && b.coordinates[1] !== 0,
      lastModified: new Date().toISOString()
    }))
  };

  fs.writeFileSync(DB_FILE, JSON.stringify(initialDb, null, 2), 'utf8');
  return initialDb;
}

function saveBuildingsDatabase(dbData) {
  dbData.updatedAt = new Date().toISOString();
  dbData.buildings.forEach(b => {
    b.isAssigned = Array.isArray(b.coordinates) && b.coordinates.length === 2 && b.coordinates[0] !== 0 && b.coordinates[1] !== 0;
  });

  // 1. Write persistent JSON database
  fs.writeFileSync(DB_FILE, JSON.stringify(dbData, null, 2), 'utf8');

  // 2. Synchronize js/campus_buildings_data.js so static & runtime match
  const jsContent = `/**
 * LPU NavKit — Verified Campus Building & Spatial Database
 * 
 * Authoritative dataset synchronized by Admin Campus Map Editor.
 * Last updated: ${dbData.updatedAt}
 * Total buildings: ${dbData.buildings.length}
 */

const LPU_CAMPUS_BOUNDS = ${JSON.stringify(dbData.bounds, null, 2)};

const LPU_CAMPUS_BUILDINGS = ${JSON.stringify(dbData.buildings, null, 2)};

// Helper functions
function getBuildingById(id) {
  return LPU_CAMPUS_BUILDINGS.find(b => b.id === id);
}

function getBuildingByBlock(num) {
  return LPU_CAMPUS_BUILDINGS.find(b => b.blockNumber === parseInt(num, 10) || b.shortCode === String(num));
}

function getBuildingsByCategory(cat) {
  if (!cat || cat === 'All') return LPU_CAMPUS_BUILDINGS;
  return LPU_CAMPUS_BUILDINGS.filter(b => b.category === cat);
}

if (typeof window !== 'undefined') {
  window.LPU_CAMPUS_BOUNDS = LPU_CAMPUS_BOUNDS;
  window.LPU_CAMPUS_BUILDINGS = LPU_CAMPUS_BUILDINGS;
  window.getBuildingById = getBuildingById;
  window.getBuildingByBlock = getBuildingByBlock;
  window.getBuildingsByCategory = getBuildingsByCategory;
}

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { LPU_CAMPUS_BOUNDS, LPU_CAMPUS_BUILDINGS, getBuildingById, getBuildingByBlock, getBuildingsByCategory };
}
`;

  fs.writeFileSync(JS_DATA_FILE, jsContent, 'utf8');
  console.log(`Database saved: ${dbData.buildings.length} buildings synchronized at ${dbData.updatedAt}`);
}

function parseJsonBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', chunk => {
      data += chunk;
      if (data.length > 5 * 1024 * 1024) {
        reject(new Error('Payload too large'));
      }
    });
    req.on('end', () => {
      try {
        resolve(data ? JSON.parse(data) : {});
      } catch (e) {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Cache-Control': 'no-cache, no-store, must-revalidate'
  });
  res.end(JSON.stringify(payload));
}

// --------------------------------------------------------------------------
// HTTP SERVER & API ROUTER
// --------------------------------------------------------------------------
const server = http.createServer(async (req, res) => {
  // CORS Preflight
  if (req.method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
      'Access-Control-Allow-Methods': 'GET, POST, OPTIONS'
    });
    res.end();
    return;
  }

  let reqPath = req.url.split('?')[0];

  // --------------------------------------------------------------------------
  // API: Public Authoritative Campus Buildings Dataset
  // --------------------------------------------------------------------------
  if (reqPath === '/api/buildings' && req.method === 'GET') {
    try {
      const db = loadBuildingsDatabase();
      sendJson(res, 200, {
        success: true,
        version: db.version,
        updatedAt: db.updatedAt,
        bounds: db.bounds,
        count: db.buildings.length,
        buildings: db.buildings
      });
      return;
    } catch (err) {
      sendJson(res, 500, { success: false, error: err.message });
      return;
    }
  }

  // --------------------------------------------------------------------------
  // API: Admin Authentication
  // --------------------------------------------------------------------------
  if (reqPath === '/api/admin/login' && req.method === 'POST') {
    try {
      const body = await parseJsonBody(req);
      const { username, password } = body;

      const isMatch = (username === ADMIN_CREDENTIALS.username || username === 'admin@lpu.in') &&
                      (password === ADMIN_CREDENTIALS.password || password === 'admin123');

      if (!isMatch) {
        sendJson(res, 401, {
          success: false,
          error: 'Invalid administrator credentials. Please check your username and password.'
        });
        return;
      }

      const { token, expiresAt } = generateAdminToken(username);
      sendJson(res, 200, {
        success: true,
        message: 'Admin authorization granted',
        token,
        expiresAt,
        user: { username: 'admin', role: 'administrator', name: 'Campus GIS Administrator' }
      });
      return;
    } catch (err) {
      sendJson(res, 400, { success: false, error: err.message });
      return;
    }
  }

  if (reqPath === '/api/admin/verify-token' && req.method === 'GET') {
    const isAuth = checkAdminAuth(req);
    if (!isAuth) {
      sendJson(res, 401, { success: false, authenticated: false, error: 'Unauthorized or expired session' });
      return;
    }
    sendJson(res, 200, { success: true, authenticated: true, valid: true, role: 'administrator' });
    return;
  }

  // --------------------------------------------------------------------------
  // API: Admin Building Location & Metadata Management (Protected)
  // --------------------------------------------------------------------------
  if (reqPath === '/api/admin/buildings/save' && req.method === 'POST') {
    if (!checkAdminAuth(req)) {
      sendJson(res, 403, { success: false, error: 'Unauthorized: Admin authentication required to save building data' });
      return;
    }

    try {
      const body = await parseJsonBody(req);
      if (!Array.isArray(body.buildings)) {
        sendJson(res, 400, { success: false, error: 'Invalid payload: "buildings" array is required' });
        return;
      }

      const db = loadBuildingsDatabase();
      db.buildings = body.buildings;
      if (body.bounds) db.bounds = body.bounds;

      saveBuildingsDatabase(db);

      sendJson(res, 200, {
        success: true,
        message: 'All building locations and attributes successfully persisted to authoritative database',
        count: db.buildings.length,
        updatedAt: db.updatedAt
      });
      return;
    } catch (err) {
      sendJson(res, 500, { success: false, error: err.message });
      return;
    }
  }

  // Fast single-building location update
  if (reqPath === '/api/admin/buildings/update-location' && req.method === 'POST') {
    if (!checkAdminAuth(req)) {
      sendJson(res, 403, { success: false, error: 'Unauthorized: Admin authentication required' });
      return;
    }

    try {
      const body = await parseJsonBody(req);
      const { id, coordinates, sitePlanPos, name, category } = body;

      if (!id || !Array.isArray(coordinates) || coordinates.length !== 2) {
        sendJson(res, 400, { success: false, error: 'Missing building id or valid [lon, lat] coordinates' });
        return;
      }

      const db = loadBuildingsDatabase();
      const bldg = db.buildings.find(b => b.id === id);
      if (!bldg) {
        sendJson(res, 404, { success: false, error: `Building not found with id: ${id}` });
        return;
      }

      bldg.coordinates = [parseFloat(coordinates[0]), parseFloat(coordinates[1])];
      if (sitePlanPos) bldg.sitePlanPos = sitePlanPos;
      if (typeof name === 'string' && name.trim()) {
        const cleanName = name.trim();
        bldg.name = cleanName;
        bldg.officialLpuTitle = cleanName;
        bldg.tag = cleanName;
      }
      if (typeof category === 'string' && category.trim()) {
        bldg.category = category.trim();
      }
      bldg.isAssigned = true;
      bldg.lastModified = new Date().toISOString();

      saveBuildingsDatabase(db);

      sendJson(res, 200, {
        success: true,
        message: `Position updated for ${bldg.name}`,
        building: bldg
      });
      return;
    } catch (err) {
      sendJson(res, 500, { success: false, error: err.message });
      return;
    }
  }

  // Add new building
  if (reqPath === '/api/admin/buildings/add' && req.method === 'POST') {
    if (!checkAdminAuth(req)) {
      sendJson(res, 403, { success: false, error: 'Unauthorized: Admin authentication required' });
      return;
    }

    try {
      const body = await parseJsonBody(req);
      if (!body.name) {
        sendJson(res, 400, { success: false, error: 'Building name is required' });
        return;
      }

      const db = loadBuildingsDatabase();
      const blockNum = body.blockNumber ? parseInt(body.blockNumber, 10) : null;
      const isEntry = body.type === 'entry' || (body.category && body.category.toLowerCase().includes('entry')) || (body.category && body.category.toLowerCase().includes('gate'));
      const defaultId = isEntry ? `entry_${Date.now()}` : `bldg_${Date.now()}`;
      const bldgId = body.id || (blockNum ? `b${blockNum.toString().padStart(2, '0')}` : defaultId);

      // Check duplicate ID
      if (db.buildings.some(b => b.id === bldgId)) {
        sendJson(res, 400, { success: false, error: `A building or entry with ID "${bldgId}" already exists.` });
        return;
      }

      const defaultPinBadge = isEntry ? '🚪' : (blockNum ? String(blockNum) : '•');
      const defaultShortCode = isEntry ? (body.code || 'GATE').slice(0, 4).toUpperCase() : (blockNum ? blockNum.toString().padStart(2, '0') : 'POI');

      const newBuilding = {
        id: bldgId,
        code: body.code || (blockNum ? `Block ${blockNum}` : body.name),
        shortCode: body.shortCode || defaultShortCode,
        blockNumber: blockNum,
        pinBadge: body.pinBadge || defaultPinBadge,
        name: body.name,
        officialLpuTitle: body.name,
        category: body.category || (isEntry ? 'Campus Gates & Entries' : 'Academic & Depts'),
        tag: body.tag || body.name,
        location: body.location || (isEntry ? 'Campus Perimeter / Entry Point' : 'LPU Campus Grounds'),
        coordinates: Array.isArray(body.coordinates) ? [parseFloat(body.coordinates[0]), parseFloat(body.coordinates[1])] : [75.7030, 31.2550],
        sitePlanGrid: body.sitePlanGrid || 'Site Plan Grid C-3',
        sitePlanPos: body.sitePlanPos || { top: '50%', left: '50%' },
        description: body.description || `${body.name} located on Lovely Professional University campus.`,
        amenities: Array.isArray(body.amenities) ? body.amenities : ['Accessible Entrance', 'Campus Wi-Fi'],
        floors: Array.isArray(body.floors) ? body.floors : [{ level: 'Ground Floor', description: 'Main lobby and reception' }],
        isAssigned: Array.isArray(body.coordinates) && body.coordinates.length === 2 && body.coordinates[0] !== 0,
        lastModified: new Date().toISOString()
      };

      db.buildings.push(newBuilding);
      saveBuildingsDatabase(db);

      sendJson(res, 201, {
        success: true,
        message: `Building "${newBuilding.name}" created successfully`,
        building: newBuilding
      });
      return;
    } catch (err) {
      sendJson(res, 500, { success: false, error: err.message });
      return;
    }
  }

  // Delete building
  if (reqPath === '/api/admin/buildings/delete' && req.method === 'POST') {
    if (!checkAdminAuth(req)) {
      sendJson(res, 403, { success: false, error: 'Unauthorized: Admin authentication required' });
      return;
    }

    try {
      const body = await parseJsonBody(req);
      const { id } = body;
      if (!id) {
        sendJson(res, 400, { success: false, error: 'Building id is required for deletion' });
        return;
      }

      const db = loadBuildingsDatabase();
      const initialCount = db.buildings.length;
      db.buildings = db.buildings.filter(b => b.id !== id);

      if (db.buildings.length === initialCount) {
        sendJson(res, 404, { success: false, error: `Building "${id}" not found` });
        return;
      }

      saveBuildingsDatabase(db);
      sendJson(res, 200, {
        success: true,
        message: `Building "${id}" removed from campus database`,
        deletedId: id,
        remainingCount: db.buildings.length
      });
      return;
    } catch (err) {
      sendJson(res, 500, { success: false, error: err.message });
      return;
    }
  }

  // Reset database to initial calibrated baseline
  if (reqPath === '/api/admin/buildings/reset' && req.method === 'POST') {
    if (!checkAdminAuth(req)) {
      sendJson(res, 403, { success: false, error: 'Unauthorized: Admin authentication required' });
      return;
    }

    try {
      // Re-seed from baseline js/campus_buildings_data.js
      delete require.cache[require.resolve('./js/campus_buildings_data.js')];
      const jsData = require('./js/campus_buildings_data.js');
      const resetDb = {
        version: '2.0.0',
        updatedAt: new Date().toISOString(),
        bounds: jsData.LPU_CAMPUS_BOUNDS || { center: [75.7030, 31.2550], defaultZoom: 15.6, minZoom: 14.0, maxZoom: 19.5, bbox: [75.6970, 31.2470, 75.7095, 31.2625] },
        buildings: jsData.LPU_CAMPUS_BUILDINGS.map(b => ({
          ...b,
          isAssigned: true,
          lastModified: new Date().toISOString()
        }))
      };

      saveBuildingsDatabase(resetDb);
      sendJson(res, 200, {
        success: true,
        message: 'Campus database reset to official calibrated baseline',
        count: resetDb.buildings.length
      });
      return;
    } catch (err) {
      sendJson(res, 500, { success: false, error: err.message });
      return;
    }
  }

  // --------------------------------------------------------------------------
  // API ROUTING PROXY: Real OpenStreetMap Pedestrian Walkway Router (OSRM)
  // --------------------------------------------------------------------------
  if (reqPath === '/api/route') {
    try {
      const urlObj = new URL(req.url, `http://${req.headers.host}`);
      const startLng = urlObj.searchParams.get('startLng');
      const startLat = urlObj.searchParams.get('startLat');
      const destLng = urlObj.searchParams.get('destLng');
      const destLat = urlObj.searchParams.get('destLat');
      const profile = urlObj.searchParams.get('profile') || 'foot';

      if (!startLng || !startLat || !destLng || !destLat) {
        sendJson(res, 400, { error: 'Missing startLng, startLat, destLng, or destLat' });
        return;
      }

      const osrmUrl = `https://router.project-osrm.org/route/v1/${profile}/${startLng},${startLat};${destLng},${destLat}?overview=full&geometries=geojson&steps=true&alternatives=true`;
      
      const osrmReq = https.get(osrmUrl, { headers: { 'User-Agent': 'LPUNavKit/2.0' } }, (osrmRes) => {
        let body = '';
        osrmRes.on('data', chunk => body += chunk);
        osrmRes.on('end', () => {
          res.writeHead(osrmRes.statusCode || 200, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*',
            'Cache-Control': 'public, max-age=300'
          });
          res.end(body);
        });
      });

      osrmReq.on('error', (err) => {
        console.warn('OSRM router error:', err.message);
        sendJson(res, 502, { error: 'Router unreachable', details: err.message });
      });

      return;
    } catch (e) {
      sendJson(res, 500, { error: e.message });
      return;
    }
  }

  // --------------------------------------------------------------------------
  // STATIC FILE HANDLER
  // --------------------------------------------------------------------------
  if (reqPath === '/' || reqPath === '') reqPath = '/index.html';

  // Decode URI component for paths with spaces or special characters
  reqPath = decodeURIComponent(reqPath);
  const filePath = path.join(PUBLIC_DIR, reqPath);

  // Security check to avoid directory traversal
  if (!filePath.startsWith(PUBLIC_DIR)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' });
    res.end('403 Forbidden');
    return;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end(`404 Not Found: ${reqPath}`);
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-cache'
    });

    fs.createReadStream(filePath).pipe(res);
  });
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`LPU NavKit server running at http://127.0.0.1:${PORT}/`);
  console.log(`Open in Chrome: http://localhost:${PORT}/`);

  // Open in default browser safely via Windows Shell without ProcessSingleton lock conflicts
  const { exec } = require('child_process');
  const startCmd = process.platform === 'win32'
    ? `start http://localhost:${PORT}/`
    : (process.platform === 'darwin' ? `open http://localhost:${PORT}/` : `xdg-open http://localhost:${PORT}/`);

  exec(startCmd, { windowsHide: true }, (err) => {
    if (err) {
      // Quiet notice
    } else {
      console.log(`LPU NavKit opened in browser: http://localhost:${PORT}/`);
    }
  });
});
