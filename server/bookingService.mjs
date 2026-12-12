import crypto from 'node:crypto';
import { createRequire } from 'node:module';
import { createClient } from '@supabase/supabase-js';

const require = createRequire(import.meta.url);

// Loaded via createRequire so both local Node and Vercel nft bundler include it reliably.
export const menuCatalog = require('../shared/menuCatalog.json');
const menuMap = new Map(menuCatalog.map((item) => [item.id, item]));

const TAX_RATE = 0.08875;
const DELIVERY_FEE = 6;

export const ALLOWED_TIME_SLOTS = [
  '17:30',
  '18:00',
  '18:30',
  '19:00',
  '19:30',
  '20:00',
  '20:30',
  '21:00',
  '21:30',
];

export const ALLOWED_SEATING_OPTIONS = [
  'Main Dining Room',
  'Candlelit Booth',
  "Chef's Counter",
  'Cellar Lounge',
];

export const ALLOWED_ORDER_TYPES = [
  'Pickup',
  'Dine-In Pre-Order',
  'Local Delivery',
];

export class BookingServiceError extends Error {
  constructor(statusCode, message, extra = {}) {
    super(message);
    this.name = 'BookingServiceError';
    this.statusCode = statusCode;
    this.extra = extra;
  }
}

let cachedClient = null;
let cachedKey = '';

export function isSupabaseConfigured() {
  return Boolean(
    process.env.SUPABASE_URL?.trim() &&
      process.env.SUPABASE_SERVICE_ROLE_KEY?.trim()
  );
}

export function getSupabaseAdmin(overrideClient) {
  if (overrideClient) return overrideClient;

  const url = process.env.SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!url || !serviceKey) {
    throw new BookingServiceError(
      503,
      'Booking database is not configured. Please contact the restaurant directly.'
    );
  }

  const cacheFingerprint = `${url}::${serviceKey.slice(0, 8)}`;
  if (cachedClient && cachedKey === cacheFingerprint) {
    return cachedClient;
  }

  cachedClient = createClient(url, serviceKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
  cachedKey = cacheFingerprint;
  return cachedClient;
}

export function sendJson(res, statusCode, payload) {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };
  if (statusCode === 204) {
    res.writeHead(204, headers);
    res.end();
    return;
  }
  res.writeHead(statusCode, {
    ...headers,
    'Content-Type': 'application/json; charset=utf-8',
  });
  res.end(JSON.stringify(payload));
}

export function handleApiError(res, err) {
  if (err instanceof BookingServiceError) {
    sendJson(res, err.statusCode, {
      error: err.message,
      ...err.extra,
    });
    return;
  }
  console.error('[Bella Booking API Error]', err?.message || err);
  sendJson(res, 500, {
    error:
      'We could not process your request right now. Please try again shortly.',
  });
}

export function readBody(req) {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body);
  }
  if (typeof req.body === 'string') {
    try {
      return Promise.resolve(req.body.trim() ? JSON.parse(req.body) : {});
    } catch {
      return Promise.reject(new BookingServiceError(400, 'Invalid JSON body.'));
    }
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new BookingServiceError(413, 'Request payload too large.'));
      }
    });
    req.on('end', () => {
      if (!raw.trim()) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new BookingServiceError(400, 'Invalid JSON body.'));
      }
    });
    req.on('error', () =>
      reject(new BookingServiceError(400, 'Unable to read request body.'))
    );
  });
}

export function parseQueryRefs(req) {
  try {
    const url = new URL(req.url || '/', 'http://localhost');
    const single = (req.query?.referenceId ?? url.searchParams.get('referenceId') ?? '').trim();
    const refsRaw = (req.query?.refs ?? url.searchParams.get('refs') ?? '').trim();
    const list = [
      ...(single ? [single] : []),
      ...(refsRaw ? refsRaw.split(',') : []),
    ]
      .map((s) => s.trim().toUpperCase())
      .filter((s) => /^BELLA-(RES|ORD)-[A-Z0-9]{4,10}$/.test(s));

    return Array.from(new Set(list)).slice(0, 25);
  } catch {
    return [];
  }
}

export function extractDynamicId(req) {
  const rawId =
    req.query?.id ??
    new URL(req.url || '/', 'http://localhost').pathname.split('/').pop() ??
    '';
  return decodeURIComponent(String(rawId)).trim().toUpperCase();
}

function isValidEmail(email) {
  return (
    typeof email === 'string' &&
    email.length <= 160 &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

function normalizePhone(phone) {
  return typeof phone === 'string' ? phone.replace(/\D/g, '') : '';
}

function todayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function maxDateIso(daysAhead = 365) {
  const future = new Date();
  future.setDate(future.getDate() + daysAhead);
  const y = future.getFullYear();
  const m = String(future.getMonth() + 1).padStart(2, '0');
  const d = String(future.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function isValidCalendarDate(dateStr) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function validateReservationPayload(body) {
  const errors = {};
  const name = String(body.name ?? '').trim();
  const email = String(body.email ?? '').trim().toLowerCase();
  const phone = String(body.phone ?? '').trim();
  const phoneNormalized = normalizePhone(phone);
  const date = String(body.date ?? '').trim();
  const time = String(body.time ?? '').trim();
  const guests = Number(body.guests);
  const seating = String(body.seating ?? ALLOWED_SEATING_OPTIONS[0]).trim();
  const notes = String(body.notes ?? '').trim();

  if (name.length < 2 || name.length > 100) {
    errors.name = 'Full name must be between 2 and 100 characters.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Valid email address is required.';
  }
  if (phoneNormalized.length < 7 || phoneNormalized.length > 20 || phone.length > 32) {
    errors.phone = 'Valid phone number (7 to 20 digits) is required.';
  }
  if (!isValidCalendarDate(date)) {
    errors.date = 'Please provide a valid reservation date.';
  } else if (date < todayIso()) {
    errors.date = 'Reservation date cannot be in the past.';
  } else if (date > maxDateIso(365)) {
    errors.date = 'Reservations can only be booked up to 1 year in advance.';
  }
  if (!ALLOWED_TIME_SLOTS.includes(time)) {
    errors.time = 'Please choose a valid evening seating time.';
  }
  if (!Number.isInteger(guests) || guests < 1 || guests > 16) {
    errors.guests = 'Party size must be between 1 and 16 guests.';
  }
  if (!ALLOWED_SEATING_OPTIONS.includes(seating)) {
    errors.seating = 'Please choose a valid seating area.';
  }
  if (notes.length > 500) {
    errors.notes = 'Special requests must be 500 characters or fewer.';
  }

  return {
    errors,
    clean: {
      name,
      email,
      phone,
      phoneNormalized,
      date,
      time,
      guests,
      seating,
      notes,
    },
  };
}

export function validateOrderPayload(body) {
  const errors = {};
  const customerName = String(body.customerName ?? '').trim();
  const email = String(body.email ?? '').trim().toLowerCase();
  const phone = String(body.phone ?? '').trim();
  const phoneNormalized = normalizePhone(phone);
  const orderType = String(body.orderType ?? '').trim();
  const scheduledDate = String(body.scheduledDate ?? '').trim();
  const scheduledTime = String(body.scheduledTime ?? '').trim();
  const deliveryAddress = String(body.deliveryAddress ?? '').trim();
  const notes = String(body.notes ?? '').trim();
  const rawItems = Array.isArray(body.items) ? body.items : [];

  if (customerName.length < 2 || customerName.length > 100) {
    errors.customerName = 'Full name must be between 2 and 100 characters.';
  }
  if (!isValidEmail(email)) {
    errors.email = 'Valid email address is required.';
  }
  if (phoneNormalized.length < 7 || phoneNormalized.length > 20 || phone.length > 32) {
    errors.phone = 'Valid phone number (7 to 20 digits) is required.';
  }
  if (!ALLOWED_ORDER_TYPES.includes(orderType)) {
    errors.orderType = 'Select Pickup, Dine-In Pre-Order, or Local Delivery.';
  }
  if (
    orderType === 'Local Delivery' &&
    (deliveryAddress.length < 6 || deliveryAddress.length > 240)
  ) {
    errors.deliveryAddress =
      'Delivery address (6 to 240 characters) is required for local delivery.';
  }
  if (!isValidCalendarDate(scheduledDate)) {
    errors.scheduledDate = 'Please provide a valid preparation date.';
  } else if (scheduledDate < todayIso()) {
    errors.scheduledDate = 'Scheduled date cannot be in the past.';
  } else if (scheduledDate > maxDateIso(90)) {
    errors.scheduledDate = 'Food orders can be scheduled up to 90 days ahead.';
  }
  if (!ALLOWED_TIME_SLOTS.includes(scheduledTime)) {
    errors.scheduledTime = 'Please select a valid preparation time.';
  }
  if (notes.length > 500) {
    errors.notes = 'Order notes must be 500 characters or fewer.';
  }

  const mergedQty = new Map();
  for (const entry of rawItems) {
    const id = String(entry?.menuItemId ?? '').trim();
    const dish = menuMap.get(id);
    const qty = Number(entry?.quantity);
    if (!dish || !Number.isInteger(qty) || qty < 1 || qty > 25) {
      errors.items = 'Order contains an invalid menu item or quantity.';
      break;
    }
    const nextQty = (mergedQty.get(id) ?? 0) + qty;
    if (nextQty > 25) {
      errors.items = 'Maximum quantity per dish is 25.';
      break;
    }
    mergedQty.set(id, nextQty);
  }

  const normalizedItems = Array.from(mergedQty.entries()).map(([id, quantity]) => {
    const dish = menuMap.get(id);
    return {
      menuItemId: dish.id,
      name: dish.name,
      unitPrice: dish.price,
      quantity,
      lineTotal: Number((dish.price * quantity).toFixed(2)),
    };
  });

  if (normalizedItems.length === 0 && !errors.items) {
    errors.items = 'Please add at least one dish to your food booking.';
  }

  const fingerprintSource = normalizedItems
    .map((i) => `${i.menuItemId}:${i.quantity}`)
    .sort()
    .join('|');
  const orderFingerprint = crypto
    .createHash('sha256')
    .update(fingerprintSource)
    .digest('hex')
    .slice(0, 16);

  return {
    errors,
    clean: {
      customerName,
      email,
      phone,
      phoneNormalized,
      orderType,
      scheduledDate,
      scheduledTime,
      deliveryAddress: orderType === 'Local Delivery' ? deliveryAddress : '',
      notes,
      items: normalizedItems,
      orderFingerprint,
    },
  };
}

export function makeReference(prefix) {
  return `${prefix}-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
}

function mapReservationRow(row) {
  return {
    referenceId: row.reference_id,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    name: row.customer_name,
    email: row.customer_email,
    phone: row.customer_phone,
    date: row.reservation_date,
    time: row.reservation_time,
    guests: row.guest_count,
    seating: row.seating_area,
    notes: row.special_requests ?? '',
  };
}

function mapOrderRow(row) {
  return {
    referenceId: row.reference_id,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
    customerName: row.customer_name,
    email: row.customer_email,
    phone: row.customer_phone,
    orderType: row.order_type,
    scheduledDate: row.scheduled_date,
    scheduledTime: row.scheduled_time,
    deliveryAddress: row.delivery_address ?? '',
    notes: row.special_requests ?? '',
    items: Array.isArray(row.items) ? row.items : [],
    pricing: {
      subtotal: Number(row.subtotal),
      tax: Number(row.tax),
      deliveryFee: Number(row.delivery_fee),
      total: Number(row.total),
    },
  };
}

export async function checkDatabaseHealth(overrideClient) {
  if (!overrideClient && !isSupabaseConfigured()) {
    return {
      ok: false,
      database: 'unconfigured',
      service: 'Bella Restaurant Booking API',
      error: 'Missing server database credentials.',
    };
  }

  const supabase = getSupabaseAdmin(overrideClient);
  const [resCount, ordCount] = await Promise.all([
    supabase.from('reservations').select('id', { count: 'exact', head: true }),
    supabase.from('food_orders').select('id', { count: 'exact', head: true }),
  ]);

  if (resCount.error || ordCount.error) {
    console.error(
      '[Bella Health Check DB Error]',
      resCount.error?.message || ordCount.error?.message
    );
    return {
      ok: false,
      database: 'error',
      service: 'Bella Restaurant Booking API',
      error: 'Database connection check failed.',
    };
  }

  return {
    ok: true,
    database: 'supabase',
    service: 'Bella Restaurant Booking API',
    reservationsCount: resCount.count ?? 0,
    ordersCount: ordCount.count ?? 0,
    timestamp: new Date().toISOString(),
  };
}

export async function listReservationsByRefs(refs, overrideClient) {
  if (!refs || refs.length === 0) return [];
  const supabase = getSupabaseAdmin(overrideClient);
  const { data, error } = await supabase
    .from('reservations')
    .select('*')
    .in('reference_id', refs)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[Bella List Reservations Error]', error.message);
    throw new BookingServiceError(500, 'Unable to load reservations.');
  }
  return (data ?? []).map(mapReservationRow);
}

export async function createReservationRecord(clean, overrideClient) {
  const supabase = getSupabaseAdmin(overrideClient);

  // Explicit duplicate check by email or normalized phone for the same date & time slot
  const { data: existing, error: lookupError } = await supabase
    .from('reservations')
    .select('reference_id')
    .eq('reservation_date', clean.date)
    .eq('reservation_time', clean.time)
    .eq('status', 'Confirmed')
    .or(
      `customer_email.ilike.${clean.email},phone_normalized.eq.${clean.phoneNormalized}`
    )
    .limit(1);

  if (lookupError) {
    console.error('[Bella Duplicate Check Error]', lookupError.message);
    throw new BookingServiceError(500, 'Unable to verify reservation availability.');
  }

  if (existing && existing.length > 0) {
    throw new BookingServiceError(
      409,
      `A confirmed reservation already exists for this email or phone at ${clean.date} ${clean.time} (Ref: ${existing[0].reference_id}).`,
      { existingReferenceId: existing[0].reference_id }
    );
  }

  const rowToInsert = {
    reference_id: makeReference('BELLA-RES'),
    customer_name: clean.name,
    customer_email: clean.email,
    customer_phone: clean.phone,
    phone_normalized: clean.phoneNormalized,
    reservation_date: clean.date,
    reservation_time: clean.time,
    guest_count: clean.guests,
    seating_area: clean.seating,
    special_requests: clean.notes,
    status: 'Confirmed',
  };

  const { data, error } = await supabase
    .from('reservations')
    .insert(rowToInsert)
    .select('*')
    .single();

  if (error) {
    if (error.code === '23505') {
      throw new BookingServiceError(
        409,
        `A confirmed reservation already exists for ${clean.date} at ${clean.time}.`
      );
    }
    console.error('[Bella Insert Reservation Error]', error.message);
    throw new BookingServiceError(500, 'Unable to save reservation right now.');
  }

  return mapReservationRow(data);
}

export async function updateReservationStatus(refId, nextStatus, overrideClient) {
  if (!['Confirmed', 'Cancelled'].includes(nextStatus)) {
    throw new BookingServiceError(400, 'Invalid reservation status update.');
  }

  const supabase = getSupabaseAdmin(overrideClient);
  const { data, error } = await supabase
    .from('reservations')
    .update({ status: nextStatus })
    .eq('reference_id', refId)
    .select('*')
    .maybeSingle();

  if (error) {
    console.error('[Bella Update Reservation Error]', error.message);
    throw new BookingServiceError(500, 'Unable to update reservation status.');
  }
  if (!data) {
    throw new BookingServiceError(404, 'Reservation reference not found.');
  }
  return mapReservationRow(data);
}

export async function listOrdersByRefs(refs, overrideClient) {
  if (!refs || refs.length === 0) return [];
  const supabase = getSupabaseAdmin(overrideClient);
  const { data, error } = await supabase
    .from('food_orders')
    .select('*')
    .in('reference_id', refs)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('[Bella List Orders Error]', error.message);
    throw new BookingServiceError(500, 'Unable to load food orders.');
  }
  return (data ?? []).map(mapOrderRow);
}

export async function createOrderRecord(clean, overrideClient) {
  const supabase = getSupabaseAdmin(overrideClient);

  const subtotal = Number(
    clean.items.reduce((sum, item) => sum + item.lineTotal, 0).toFixed(2)
  );
  const tax = Number((subtotal * TAX_RATE).toFixed(2));
  const deliveryFee = clean.orderType === 'Local Delivery' ? DELIVERY_FEE : 0;
  const total = Number((subtotal + tax + deliveryFee).toFixed(2));

  // Prevent accidental duplicate active order submission with identical items & slot
  const { data: existing, error: lookupError } = await supabase
    .from('food_orders')
    .select('reference_id')
    .ilike('customer_email', clean.email)
    .eq('scheduled_date', clean.scheduledDate)
    .eq('scheduled_time', clean.scheduledTime)
    .eq('order_type', clean.orderType)
    .eq('order_fingerprint', clean.orderFingerprint)
    .eq('status', 'Confirmed')
    .limit(1);

  if (lookupError) {
    console.error('[Bella Duplicate Order Check Error]', lookupError.message);
    throw new BookingServiceError(500, 'Unable to verify order details.');
  }

  if (existing && existing.length > 0) {
    throw new BookingServiceError(
      409,
      `An identical confirmed food booking already exists for ${clean.scheduledDate} at ${clean.scheduledTime} (Ref: ${existing[0].reference_id}).`,
      { existingReferenceId: existing[0].reference_id }
    );
  }

  const rowToInsert = {
    reference_id: makeReference('BELLA-ORD'),
    customer_name: clean.customerName,
    customer_email: clean.email,
    customer_phone: clean.phone,
    phone_normalized: clean.phoneNormalized,
    order_type: clean.orderType,
    scheduled_date: clean.scheduledDate,
    scheduled_time: clean.scheduledTime,
    delivery_address: clean.deliveryAddress,
    special_requests: clean.notes,
    items: clean.items,
    subtotal,
    tax,
    delivery_fee: deliveryFee,
    total,
    order_fingerprint: clean.orderFingerprint,
    status: 'Confirmed',
  };

  const { data, error } = await supabase
    .from('food_orders')
    .insert(rowToInsert)
    .select('*')
    .single();

  if (error) {
    if (error.code === '23505') {
      throw new BookingServiceError(
        409,
        `An identical confirmed food booking already exists for ${clean.scheduledDate} at ${clean.scheduledTime}.`
      );
    }
    console.error('[Bella Insert Order Error]', error.message);
    throw new BookingServiceError(500, 'Unable to save food order right now.');
  }

  return mapOrderRow(data);
}

export async function updateOrderStatus(refId, nextStatus, overrideClient) {
  if (!['Confirmed', 'Cancelled'].includes(nextStatus)) {
    throw new BookingServiceError(400, 'Invalid order status update.');
  }

  const supabase = getSupabaseAdmin(overrideClient);
  const { data, error } = await supabase
    .from('food_orders')
    .update({ status: nextStatus })
    .eq('reference_id', refId)
    .select('*')
    .maybeSingle();

  if (error) {
    console.error('[Bella Update Order Error]', error.message);
    throw new BookingServiceError(500, 'Unable to update order status.');
  }
  if (!data) {
    throw new BookingServiceError(404, 'Order reference not found.');
  }
  return mapOrderRow(data);
}
