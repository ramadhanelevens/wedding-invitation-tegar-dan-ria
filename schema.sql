-- Neon Serverless Postgres schema untuk RSVP & Ucapan
-- Jalankan sekali di Neon SQL Editor (atau otomatis dibuat oleh api/wishes.js)

CREATE TABLE IF NOT EXISTS wishes (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  attendance TEXT NOT NULL CHECK (attendance IN ('Hadir', 'Tidak Hadir')),
  guests INTEGER NOT NULL DEFAULT 1 CHECK (guests >= 0 AND guests <= 4),
  message TEXT NOT NULL,
  check_in_code TEXT UNIQUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_wishes_created_at ON wishes (created_at DESC);
