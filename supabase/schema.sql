-- Bella Restaurant — Supabase PostgreSQL Schema & Row Level Security
-- Run this SQL in your Supabase Dashboard -> SQL Editor before starting the server.

create extension if not exists pgcrypto;

-- Shared trigger function to automatically update updated_at timestamps
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ============================================================================
-- 1. TABLE RESERVATIONS
-- ============================================================================
create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  customer_name text not null check (char_length(trim(customer_name)) >= 2),
  customer_email text not null check (customer_email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  customer_phone text not null check (char_length(regexp_replace(customer_phone, '\D', '', 'g')) >= 7),
  phone_normalized text not null check (char_length(phone_normalized) >= 7),
  reservation_date date not null,
  reservation_time text not null check (reservation_time ~ '^\d{2}:\d{2}$'),
  guest_count integer not null check (guest_count >= 1 and guest_count <= 16),
  seating_area text not null default 'Main Dining Room',
  special_requests text not null default '',
  status text not null default 'Confirmed' check (status in ('Confirmed', 'Cancelled', 'Seated', 'Completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Prevent duplicate active reservations for the same guest email or phone at the same date & time
create unique index if not exists reservations_unique_active_email_slot
  on public.reservations (lower(customer_email), reservation_date, reservation_time)
  where status = 'Confirmed';

create unique index if not exists reservations_unique_active_phone_slot
  on public.reservations (phone_normalized, reservation_date, reservation_time)
  where status = 'Confirmed';

create index if not exists reservations_date_time_idx
  on public.reservations (reservation_date, reservation_time);

drop trigger if exists trg_reservations_updated_at on public.reservations;
create trigger trg_reservations_updated_at
  before update on public.reservations
  for each row
  execute function public.set_updated_at();

-- ============================================================================
-- 2. ONLINE FOOD BOOKINGS / ORDERS
-- ============================================================================
create table if not exists public.food_orders (
  id uuid primary key default gen_random_uuid(),
  reference_id text not null unique,
  customer_name text not null check (char_length(trim(customer_name)) >= 2),
  customer_email text not null check (customer_email ~* '^[^\s@]+@[^\s@]+\.[^\s@]+$'),
  customer_phone text not null check (char_length(regexp_replace(customer_phone, '\D', '', 'g')) >= 7),
  phone_normalized text not null check (char_length(phone_normalized) >= 7),
  order_type text not null check (order_type in ('Pickup', 'Dine-In Pre-Order', 'Local Delivery')),
  scheduled_date date not null,
  scheduled_time text not null check (scheduled_time ~ '^\d{2}:\d{2}$'),
  delivery_address text not null default '',
  special_requests text not null default '',
  items jsonb not null,
  subtotal numeric(10, 2) not null check (subtotal >= 0),
  tax numeric(10, 2) not null check (tax >= 0),
  delivery_fee numeric(10, 2) not null default 0 check (delivery_fee >= 0),
  total numeric(10, 2) not null check (total >= 0),
  order_fingerprint text not null,
  status text not null default 'Confirmed' check (status in ('Confirmed', 'Cancelled', 'Preparing', 'Completed')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Prevent accidental duplicate active food orders with identical cart & schedule
create unique index if not exists food_orders_unique_active_fingerprint
  on public.food_orders (lower(customer_email), scheduled_date, scheduled_time, order_type, order_fingerprint)
  where status = 'Confirmed';

create index if not exists food_orders_date_time_idx
  on public.food_orders (scheduled_date, scheduled_time);

drop trigger if exists trg_food_orders_updated_at on public.food_orders;
create trigger trg_food_orders_updated_at
  before update on public.food_orders
  for each row
  execute function public.set_updated_at();

-- ============================================================================
-- 3. ROW LEVEL SECURITY (RLS) & STRICT ACCESS POLICIES
-- ============================================================================
-- All database reads/writes are performed exclusively by server-side API routes
-- using SUPABASE_SERVICE_ROLE_KEY (which bypasses RLS safely on the server).
-- Direct public access via anon or authenticated client keys is blocked so
-- customer PII (names, emails, phones, delivery addresses) is never exposed.

alter table public.reservations enable row level security;
alter table public.food_orders enable row level security;

revoke all on table public.reservations from anon, authenticated;
revoke all on table public.food_orders from anon, authenticated;

drop policy if exists "Deny public access to reservations" on public.reservations;
create policy "Deny public access to reservations"
  on public.reservations
  as restrictive
  for all
  to anon, authenticated
  using (false)
  with check (false);

drop policy if exists "Deny public access to food_orders" on public.food_orders;
create policy "Deny public access to food_orders"
  on public.food_orders
  as restrictive
  for all
  to anon, authenticated
  using (false)
  with check (false);
