import {
  BookingServiceError,
  createOrderRecord,
  handleApiError,
  listOrdersByRefs,
  parseQueryRefs,
  readBody,
  sendJson,
  validateOrderPayload,
} from '../../server/bookingService.mjs';

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    sendJson(res, 204);
    return;
  }

  try {
    if (req.method === 'GET') {
      const refs = parseQueryRefs(req);
      const orders = await listOrdersByRefs(refs);
      sendJson(res, 200, { orders });
      return;
    }

    if (req.method === 'POST') {
      const body = await readBody(req);
      const { errors, clean } = validateOrderPayload(body);
      if (Object.keys(errors).length > 0) {
        throw new BookingServiceError(400, 'Validation failed', { errors });
      }
      const order = await createOrderRecord(clean);
      sendJson(res, 201, { order });
      return;
    }

    sendJson(res, 405, { error: 'Method not allowed' });
  } catch (err) {
    handleApiError(res, err);
  }
}
