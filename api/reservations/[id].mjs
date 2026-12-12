import {
  BookingServiceError,
  extractDynamicId,
  handleApiError,
  readBody,
  sendJson,
  updateReservationStatus,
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
      throw new BookingServiceError(400, 'Missing reservation reference ID.');
    }
    const body = await readBody(req);
    const nextStatus = String(body.status ?? '').trim();
    const reservation = await updateReservationStatus(refId, nextStatus);
    sendJson(res, 200, { reservation });
  } catch (err) {
    handleApiError(res, err);
  }
}
