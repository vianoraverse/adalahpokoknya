// Menjalankan server di laptop: npm run dev / npm start / npm run demo.
// Saat di-hosting di Vercel, titik masuknya server.js (folder paling luar), bukan file ini.
import { buatApp } from './app.js';
import { config } from './config.js';
import { isiDemo } from './demo.js';

const { app, db } = await buatApp();
// `npm run demo` menambahkan akun demo dan mahasiswa contoh (sekali saja).
if (process.argv.includes('--demo')) await isiDemo(db);

app.listen(config.port, () => {
  console.log(`YourWay API berjalan di http://localhost:${config.port} (basis data: ${db.jenis})`);
});
