const STORAGE_KEY = 'wedding_ria_tegar_rsvp_v1';
const API_URL = '/api/wishes';

function readStorage() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeStorage(items) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-mode failures
  }
}

function generateCheckInCode(existingItems) {
  const existingCodes = new Set(
    existingItems.map((item) => item.checkInCode).filter(Boolean),
  );
  let code = '';
  do {
    const num = Math.floor(1000 + Math.random() * 9000);
    code = `RT-${num}`;
  } while (existingCodes.has(code));
  return code;
}

export async function getWishes() {
  try {
    const response = await fetch(API_URL, { method: 'GET' });
    if (response.ok) {
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        const data = await response.json();
        if (Array.isArray(data)) return data;
      }
    }
  } catch {
    // Fallback ke localStorage saat mode dev lokal tanpa /api/wishes
  }

  const items = readStorage();
  return [...items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function submitRsvp(payload) {
  const name = String(payload?.name || '').trim();
  const attendance = payload?.attendance === 'Tidak Hadir' ? 'Tidak Hadir' : 'Hadir';
  const guests = Math.min(4, Math.max(1, Number(payload?.guests) || 1));
  const message = String(payload?.message || '').trim();

  if (!name) {
    throw new Error('Nama tamu wajib diisi.');
  }
  if (!message) {
    throw new Error('Ucapan dan doa wajib diisi.');
  }

  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, attendance, guests, message }),
    });

    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data?.error || 'Gagal menyimpan konfirmasi RSVP.');
      }
      return data;
    }
  } catch (err) {
    if (err?.message && !String(err.message).includes('Failed to fetch')) {
      // Kalau server /api/wishes aktif dan mengembalikan error validasi/DB, lempar ke UI
      if (err.message.includes('wajib') || err.message.includes('Gagal menyimpan')) {
        throw err;
      }
    }
  }

  // Fallback otomatis ke localStorage saat jalan lokal (vite dev) tanpa backend
  const current = readStorage();
  const newEntry = {
    id: `wish-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    attendance,
    guests: attendance === 'Hadir' ? guests : 0,
    message,
    checkInCode: attendance === 'Hadir' ? generateCheckInCode(current) : null,
    createdAt: new Date().toISOString(),
  };

  const updated = [newEntry, ...current];
  writeStorage(updated);
  return newEntry;
}

export async function deleteWish(id) {
  try {
    const response = await fetch(`${API_URL}?id=${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (response.ok) {
      return getWishes();
    }
  } catch {
    // Fallback ke localStorage
  }

  const current = readStorage();
  const updated = current.filter((item) => item.id !== id);
  writeStorage(updated);
  return updated;
}
