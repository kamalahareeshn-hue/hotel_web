import {
  BookingServiceError,
  extractDynamicId,
  handleApiError,
  readBody,
  sendJson,
  updateOrderStatus,
} from '../../server/bookingService.mjs';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204);
    return;
  }

  if (req.method !== 'PATCH') {
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  try {
    const refId = extractDynamicId(req);
    if (!refId || refId === '[ID]') {
      throw new BookingServiceError(400, 'Missing order reference ID.');
    }
    const body = await readBody(req);
    const nextStatus = String(body.status ?? '').trim();
    const order = await updateOrderStatus(refId, nextStatus);
    sendJson(res, 200, { order });
  } catch (err) {
    handleApiError(res, err);
  }
}
