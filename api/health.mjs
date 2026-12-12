import {
  checkDatabaseHealth,
  handleApiError,
  sendJson,
} from '../server/bookingService.mjs';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204);
    return;
  }
  if (req.method !== 'GET') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  try {
    const health = await checkDatabaseHealth();
    sendJson(res, health.ok ? 200 : 503, health);
  } catch (err) {
    handleApiError(res, err);
  }
}
