import { neon } from '@neondatabase/serverless';

let schemaReady = false;

function getSql() {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error('DATABASE_URL belum diset di environment variable.');
  }
  return neon(connectionString);
}

async function ensureSchema(sql) {
  if (schemaReady) return;
  await sql`
    CREATE TABLE IF NOT EXISTS wishes (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      attendance TEXT NOT NULL CHECK (attendance IN ('Hadir', 'Tidak Hadir')),
      guests INTEGER NOT NULL DEFAULT 1 CHECK (guests >= 0 AND guests <= 4),
      message TEXT NOT NULL,
      check_in_code TEXT UNIQUE,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
  schemaReady = true;
}

function mapRow(row) {
  return {
    id: row.id,
    name: row.name,
    attendance: row.attendance,
    guests: row.guests,
    message: row.message,
    checkInCode: row.check_in_code,
    createdAt: row.created_at,
  };
}

async function generateUniqueCheckInCode(sql) {
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const num = Math.floor(1000 + Math.random() * 9000);
    const code = `RT-${num}`;
    const existing = await sql`
      SELECT 1 FROM wishes WHERE check_in_code = ${code} LIMIT 1
    `;
    if (existing.length === 0) return code;
  }
  return `RT-${Date.now().toString().slice(-4)}`;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');

  let sql;
  try {
    sql = getSql();
    await ensureSchema(sql);
  } catch (err) {
    console.error('Neon init error:', err);
    return res.status(500).json({ error: 'Koneksi database belum siap.' });
  }

  if (req.method === 'GET') {
    try {
      const rows = await sql`
        SELECT id, name, attendance, guests, message, check_in_code, created_at
        FROM wishes
        ORDER BY created_at DESC
        LIMIT 500
      `;
      return res.status(200).json(rows.map(mapRow));
    } catch (err) {
      console.error('GET /api/wishes error:', err);
      return res.status(500).json({ error: 'Gagal memuat daftar ucapan.' });
    }
  }

  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
      const name = String(body.name || '').trim().slice(0, 80);
      const attendance = body.attendance === 'Tidak Hadir' ? 'Tidak Hadir' : 'Hadir';
      const rawGuests = Math.min(4, Math.max(1, Number(body.guests) || 1));
      const guests = attendance === 'Hadir' ? rawGuests : 0;
      const message = String(body.message || '').trim().slice(0, 400);

      if (!name) {
        return res.status(400).json({ error: 'Nama tamu wajib diisi.' });
      }
      if (!message) {
        return res.status(400).json({ error: 'Ucapan dan doa wajib diisi.' });
      }

      const id = `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const checkInCode =
        attendance === 'Hadir' ? await generateUniqueCheckInCode(sql) : null;

      const [inserted] = await sql`
        INSERT INTO wishes (id, name, attendance, guests, message, check_in_code)
        VALUES (${id}, ${name}, ${attendance}, ${guests}, ${message}, ${checkInCode})
        RETURNING id, name, attendance, guests, message, check_in_code, created_at
      `;

      return res.status(201).json(mapRow(inserted));
    } catch (err) {
      console.error('POST /api/wishes error:', err);
      return res.status(500).json({ error: 'Gagal menyimpan konfirmasi RSVP.' });
    }
  }

  if (req.method === 'DELETE') {
    try {
      const id = String(req.query?.id || '').trim();
      if (!id) {
        return res.status(400).json({ error: 'ID ucapan wajib diisi.' });
      }
      await sql`DELETE FROM wishes WHERE id = ${id}`;
      return res.status(200).json({ ok: true });
    } catch (err) {
      console.error('DELETE /api/wishes error:', err);
      return res.status(500).json({ error: 'Gagal menghapus ucapan.' });
    }
  }

  res.setHeader('Allow', 'GET, POST, DELETE');
  return res.status(405).json({ error: 'Method tidak didukung.' });
}
