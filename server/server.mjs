import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  BookingServiceError,
  checkDatabaseHealth,
  createOrderRecord,
  createReservationRecord,
  extractDynamicId,
  handleApiError,
  listOrdersByRefs,
  listReservationsByRefs,
  menuCatalog,
  parseQueryRefs,
  readBody,
  sendJson,
  updateOrderStatus,
  updateReservationStatus,
  validateOrderPayload,
  validateReservationPayload,
} from './bookingService.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ENV_PATH = path.resolve(__dirname, '..', '.env');

if (fs.existsSync(ENV_PATH) && typeof process.loadEnvFile === 'function') {
  process.loadEnvFile(ENV_PATH);
}

const PORT = Number(process.env.PORT || 4000);

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204);
    return;
  }

  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;

  try {
    if (req.method === 'GET' && pathname === '/api/health') {
      const health = await checkDatabaseHealth();
      sendJson(res, health.ok ? 200 : 503, health);
      return;
    }

    if (req.method === 'GET' && pathname === '/api/menu') {
      sendJson(res, 200, { items: menuCatalog });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/orders') {
      const refs = parseQueryRefs(req);
      const orders = await listOrdersByRefs(refs);
      sendJson(res, 200, { orders });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/orders') {
      const body = await readBody(req);
      const { errors, clean } = validateOrderPayload(body);
      if (Object.keys(errors).length > 0) {
        throw new BookingServiceError(400, 'Validation failed', { errors });
      }
      const order = await createOrderRecord(clean);
      sendJson(res, 201, { order });
      return;
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/orders/')) {
      const refId = extractDynamicId(req);
      if (!refId) {
        throw new BookingServiceError(400, 'Missing order reference ID.');
      }
      const body = await readBody(req);
      const nextStatus = String(body.status ?? '').trim();
      const order = await updateOrderStatus(refId, nextStatus);
      sendJson(res, 200, { order });
      return;
    }

    if (req.method === 'GET' && pathname === '/api/reservations') {
      const refs = parseQueryRefs(req);
      const reservations = await listReservationsByRefs(refs);
      sendJson(res, 200, { reservations });
      return;
    }

    if (req.method === 'POST' && pathname === '/api/reservations') {
      const body = await readBody(req);
      const { errors, clean } = validateReservationPayload(body);
      if (Object.keys(errors).length > 0) {
        throw new BookingServiceError(400, 'Validation failed', { errors });
      }
      const reservation = await createReservationRecord(clean);
      sendJson(res, 201, { reservation });
      return;
    }

    if (req.method === 'PATCH' && pathname.startsWith('/api/reservations/')) {
      const refId = extractDynamicId(req);
      if (!refId) {
        throw new BookingServiceError(400, 'Missing reservation reference ID.');
      }
      const body = await readBody(req);
      const nextStatus = String(body.status ?? '').trim();
      const reservation = await updateReservationStatus(refId, nextStatus);
      sendJson(res, 200, { reservation });
      return;
    }

    sendJson(res, 404, { error: 'API route not found.' });
  } catch (err) {
    handleApiError(res, err);
  }
});

server.listen(PORT, () => {
  console.log(`Bella Restaurant API listening on http://localhost:${PORT}`);
});
