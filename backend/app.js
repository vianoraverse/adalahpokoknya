// Menyusun aplikasi Express YourWay (API + halaman frontend) dan menyiapkan basis data.
// Dipakai oleh backend/index.js (dijalankan di laptop) dan server.js (dipakai Vercel).
import path from 'node:path';
import cookieParser from 'cookie-parser';
import express from 'express';
import { config } from './config.js';
import { getDb } from './db.js';
import { penanganGalat } from './http.js';
import { adminRouter } from './routes/admin.js';
import { asesmenRouter } from './routes/asesmen.js';
import { authRouter } from './routes/auth.js';
import { seed } from '../database/seed.js';

export async function buatApp() {
  const app = express();
  app.set('trust proxy', 1);
  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));
  app.use(cookieParser());
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'same-origin');
    next();
  });
  app.get('/api/health', (_req, res) => res.json({ ok: true }));
  app.use('/api/auth', authRouter);
  app.use('/api/admin', adminRouter);
  app.use('/api', asesmenRouter);
  app.use('/api', (_req, res) => res.status(404).json({ pesan: 'Alamat API tidak ditemukan.' }));
  // Frontend: berkas HTML, CSS, dan JS statis pada folder frontend/.
  // extensions: ['html'] membuat /masuk membuka masuk.html, /app/hasil membuka app/hasil.html, dst.
  // Di Vercel juga jalan: folder frontend/ ikut dibungkus bersama server (sudah dicek dengan `vercel build`).
  app.use(express.static(config.publik, { extensions: ['html'] }));
  app.use((_req, res) =>
    res.status(404).sendFile(path.join(config.publik, '404.html'), (err) => {
      if (err && !res.headersSent) res.type('text').send('Halaman tidak ditemukan.');
    }),
  );
  app.use(penanganGalat);

  const db = await getDb();
  await seed(db);
  return { app, db };
}
