import {
  BookingServiceError,
  createReservationRecord,
  handleApiError,
  listReservationsByRefs,
  parseQueryRefs,
  readBody,
  sendJson,
  validateReservationPayload,
} from '../../server/bookingService.mjs';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204);
    return;
  }

  try {
    if (req.method === 'GET') {
      const refs = parseQueryRefs(req);
      const reservations = await listReservationsByRefs(refs);
      sendJson(res, 200, { reservations });
      return;
    }

    if (req.method === 'POST') {
      const body = await readBody(req);
      const { errors, clean } = validateReservationPayload(body);
      if (Object.keys(errors).length > 0) {
        throw new BookingServiceError(400, 'Validation failed', { errors });
      }
      const reservation = await createReservationRecord(clean);
      sendJson(res, 201, { reservation });
      return;
    }

    sendJson(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    handleApiError(res, err);
  }
}

