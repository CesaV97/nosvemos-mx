-- ─── nosvemos-mx Initial Schema ─────────────────────────────────
-- Run this in your Supabase SQL editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── packages ────────────────────────────────────────────────────
CREATE TABLE packages (
  id TEXT PRIMARY KEY,
  display_name TEXT NOT NULL,
  price_mxn INTEGER NOT NULL,
  max_photos INTEGER NOT NULL DEFAULT 5,
  has_rsvp BOOLEAN NOT NULL DEFAULT false,
  has_wallet BOOLEAN NOT NULL DEFAULT false,
  has_gift_registry BOOLEAN NOT NULL DEFAULT false,
  has_dresscode BOOLEAN NOT NULL DEFAULT false,
  has_itinerary BOOLEAN NOT NULL DEFAULT false,
  features JSONB,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── templates ───────────────────────────────────────────────────
CREATE TABLE templates (
  id TEXT PRIMARY KEY,
  event_type TEXT NOT NULL CHECK (event_type IN ('boda', 'quince', 'cumple_evento')),
  name TEXT NOT NULL,
  display_name TEXT NOT NULL,
  description TEXT,
  preview_image_url TEXT,
  component_key TEXT NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT true,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── users (extends auth.users) ──────────────────────────────────
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  full_name TEXT,
  email TEXT,
  phone TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── events ──────────────────────────────────────────────────────
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  package_id TEXT NOT NULL REFERENCES packages(id),
  template_id TEXT NOT NULL REFERENCES templates(id),
  event_type TEXT NOT NULL CHECK (event_type IN ('boda', 'quince', 'cumple_evento')),
  slug TEXT UNIQUE NOT NULL,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'pending_payment', 'active', 'expired')),
  title TEXT NOT NULL,
  event_date TIMESTAMPTZ,
  message TEXT,
  location_name TEXT,
  location_address TEXT,
  location_lat FLOAT,
  location_lng FLOAT,
  location_maps_url TEXT,
  ceremony_location_name TEXT,
  ceremony_location_address TEXT,
  ceremony_time TIMESTAMPTZ,
  reception_time TIMESTAMPTZ,
  dresscode_type TEXT,
  dresscode_colors JSONB,
  whatsapp_number TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── orders ──────────────────────────────────────────────────────
CREATE TABLE orders (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id),
  package_id TEXT NOT NULL REFERENCES packages(id),
  amount_mxn INTEGER NOT NULL,
  payment_method TEXT NOT NULL CHECK (payment_method IN ('in_app', 'whatsapp')),
  payment_status TEXT NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'cancelled')),
  payment_reference TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── guests ──────────────────────────────────────────────────────
CREATE TABLE guests (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  guest_token TEXT UNIQUE NOT NULL DEFAULT encode(gen_random_bytes(12), 'base64url'),
  group_type TEXT NOT NULL CHECK (group_type IN ('individual', 'couple', 'family')),
  group_label TEXT,
  group_size INTEGER NOT NULL DEFAULT 1,
  names JSONB NOT NULL DEFAULT '[]',
  rsvp_status TEXT NOT NULL DEFAULT 'pending' CHECK (rsvp_status IN ('pending', 'confirmed', 'declined')),
  confirmed_count INTEGER DEFAULT 0,
  confirmed_names JSONB DEFAULT '[]',
  confirmation_method TEXT,
  confirmed_at TIMESTAMPTZ,
  notes TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── itinerary_items ─────────────────────────────────────────────
CREATE TABLE itinerary_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  time_from TEXT NOT NULL,
  time_to TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- ─── gift_registries ─────────────────────────────────────────────
CREATE TABLE gift_registries (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('amazon', 'liverpool', 'bank_account')),
  label TEXT,
  url TEXT,
  bank_details JSONB,
  sort_order INTEGER NOT NULL DEFAULT 0
);

-- ─── photos ──────────────────────────────────────────────────────
CREATE TABLE photos (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  event_id UUID NOT NULL REFERENCES events(id) ON DELETE CASCADE,
  storage_path TEXT NOT NULL,
  url TEXT NOT NULL,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ─── Indexes ─────────────────────────────────────────────────────
CREATE INDEX idx_events_slug ON events(slug);
CREATE INDEX idx_events_user_id ON events(user_id);
CREATE INDEX idx_events_status ON events(status);
CREATE INDEX idx_guests_event_id ON guests(event_id);
CREATE INDEX idx_guests_token ON guests(guest_token);
CREATE INDEX idx_photos_event_id ON photos(event_id);

-- ─── RLS Policies ────────────────────────────────────────────────
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE events ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE guests ENABLE ROW LEVEL SECURITY;
ALTER TABLE photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE itinerary_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE gift_registries ENABLE ROW LEVEL SECURITY;

-- users: own row only
CREATE POLICY "users_own" ON users FOR ALL USING (auth.uid() = id);

-- events: owners CRUD + public read for active
CREATE POLICY "events_owner" ON events FOR ALL USING (auth.uid() = user_id);
CREATE POLICY "events_public_read" ON events FOR SELECT USING (status = 'active');

-- guests: event owner CRUD + guests update by token (done in application layer)
CREATE POLICY "guests_owner" ON guests FOR ALL USING (
  EXISTS (SELECT 1 FROM events WHERE events.id = guests.event_id AND events.user_id = auth.uid())
);
CREATE POLICY "guests_public_read" ON guests FOR SELECT USING (
  EXISTS (SELECT 1 FROM events WHERE events.id = guests.event_id AND events.status = 'active')
);

-- photos: owner CRUD + public read
CREATE POLICY "photos_owner" ON photos FOR ALL USING (
  EXISTS (SELECT 1 FROM events WHERE events.id = photos.event_id AND events.user_id = auth.uid())
);
CREATE POLICY "photos_public_read" ON photos FOR SELECT USING (
  EXISTS (SELECT 1 FROM events WHERE events.id = photos.event_id AND events.status = 'active')
);

-- itinerary: owner CRUD + public read
CREATE POLICY "itinerary_owner" ON itinerary_items FOR ALL USING (
  EXISTS (SELECT 1 FROM events WHERE events.id = itinerary_items.event_id AND events.user_id = auth.uid())
);
CREATE POLICY "itinerary_public_read" ON itinerary_items FOR SELECT USING (
  EXISTS (SELECT 1 FROM events WHERE events.id = itinerary_items.event_id AND events.status = 'active')
);

-- gift_registries: owner CRUD + public read
CREATE POLICY "gifts_owner" ON gift_registries FOR ALL USING (
  EXISTS (SELECT 1 FROM events WHERE events.id = gift_registries.event_id AND events.user_id = auth.uid())
);
CREATE POLICY "gifts_public_read" ON gift_registries FOR SELECT USING (
  EXISTS (SELECT 1 FROM events WHERE events.id = gift_registries.event_id AND events.status = 'active')
);

-- orders: owner only
CREATE POLICY "orders_owner" ON orders FOR ALL USING (auth.uid() = user_id);

-- packages and templates: public read (seed data)
ALTER TABLE packages ENABLE ROW LEVEL SECURITY;
ALTER TABLE templates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "packages_public_read" ON packages FOR SELECT USING (true);
CREATE POLICY "templates_public_read" ON templates FOR SELECT USING (true);
