// Titik masuk untuk Vercel. Vercel mencari file server Express di folder paling luar
// (app.js, index.js, atau server.js) yang meng-export aplikasinya.
// Untuk menjalankan di laptop tetap pakai `npm run dev` (backend/index.js).
import express from 'express';
import { buatApp } from './backend/app.js';

const server = express();
const { app } = await buatApp();
server.use(app);

export default server;
