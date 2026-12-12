import type {
  FoodOrderPayload,
  FoodOrderRecord,
  ReservationFormValues,
  ReservationRecord,
} from '../types/restaurant';

export interface HealthResponse {
  ok: boolean;
  database?: 'supabase' | 'unconfigured' | 'error';
  service: string;
  ordersCount?: number;
  reservationsCount?: number;
  error?: string;
}

export class ApiValidationError extends Error {
  statusCode: number;
  fieldErrors: Record<string, string>;
  existingReferenceId?: string;

  constructor(
    message: string,
    statusCode = 400,
    fieldErrors: Record<string, string> = {},
    existingReferenceId?: string
  ) {
    super(message);
    this.statusCode = statusCode;
    this.fieldErrors = fieldErrors;
    this.existingReferenceId = existingReferenceId;
  }
}

const STORAGE_KEY = 'bella_saved_refs_v1';

interface SavedRefsStore {
  orders: string[];
  reservations: string[];
}

export function getSavedReferences(): SavedRefsStore {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { orders: [], reservations: [] };
    const parsed = JSON.parse(raw);
    return {
      orders: Array.isArray(parsed.orders) ? parsed.orders : [],
      reservations: Array.isArray(parsed.reservations) ? parsed.reservations : [],
    };
  } catch {
    return { orders: [], reservations: [] };
  }
}

export function trackSavedReference(
  kind: 'orders' | 'reservations',
  referenceId: string
): void {
  try {
    const current = getSavedReferences();
    const list = current[kind];
    if (!list.includes(referenceId)) {
      current[kind] = [referenceId, ...list].slice(0, 25);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(current));
    }
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

async function requestJson<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApiValidationError(
      data.error || `Request failed (${res.status})`,
      res.status,
      data.errors || {},
      data.existingReferenceId
    );
  }
  return data as T;
}

export async function checkBackendHealth(): Promise<HealthResponse | null> {
  try {
    const res = await fetch('/api/health');
    const data = await res.json().catch(() => null);
    if (!data) return null;
    return data as HealthResponse;
  } catch {
    return null;
  }
}

export async function createFoodOrder(
  payload: FoodOrderPayload
): Promise<FoodOrderRecord> {
  const data = await requestJson<{ order: FoodOrderRecord }>('/api/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
  trackSavedReference('orders', data.order.referenceId);
  return data.order;
}

export async function fetchFoodOrders(
  refs: string[]
): Promise<FoodOrderRecord[]> {
  if (refs.length === 0) return [];
  const query = encodeURIComponent(refs.join(','));
  const data = await requestJson<{ orders: FoodOrderRecord[] }>(
    `/api/orders?refs=${query}`
  );
  return data.orders;
}

export async function cancelFoodOrder(
  referenceId: string
): Promise<FoodOrderRecord> {
  const data = await requestJson<{ order: FoodOrderRecord }>(
    `/api/orders/${encodeURIComponent(referenceId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status: 'Cancelled' }),
    }
  );
  return data.order;
}

export async function createTableReservation(
  payload: ReservationFormValues
): Promise<ReservationRecord> {
  const data = await requestJson<{ reservation: ReservationRecord }>(
    '/api/reservations',
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  );
  trackSavedReference('reservations', data.reservation.referenceId);
  return data.reservation;
}

export async function fetchTableReservations(
  refs: string[]
): Promise<ReservationRecord[]> {
  if (refs.length === 0) return [];
  const query = encodeURIComponent(refs.join(','));
  const data = await requestJson<{ reservations: ReservationRecord[] }>(
    `/api/reservations?refs=${query}`
  );
  return data.reservations;
}

export async function cancelTableReservation(
  referenceId: string
): Promise<ReservationRecord> {
  const data = await requestJson<{ reservation: ReservationRecord }>(
    `/api/reservations/${encodeURIComponent(referenceId)}`,
    {
      method: 'PATCH',
      body: JSON.stringify({ status: 'Cancelled' }),
    }
  );
  return data.reservation;
}
