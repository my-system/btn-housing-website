# Graha Asri Residence

Website landing page dan multi-page untuk perumahan subsidi / KPR BTN.

## Tech Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- Lucide React

## Menjalankan Project

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`.

Jika memakai domain produksi sendiri, salin `.env.example` ke `.env.local` lalu isi:

```bash
NEXT_PUBLIC_SITE_URL=https://domain-anda.com
```

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm run build
npm run check
npm run start
```

## Halaman

- `/`
- `/tipe-rumah`
- `/lokasi`
- `/siteplan`
- `/galeri`
- `/kpr-btn`
- `/progress`
- `/kontak`

## Catatan

Nomor WhatsApp, harga, dan status unit dapat diedit dari `lib/data.ts`.

URL produksi dan metadata utama dapat diedit dari `lib/site.ts`, atau melalui environment variable `NEXT_PUBLIC_SITE_URL`.

## Security Notes

`npm audit` dapat melaporkan advisory PostCSS dari dependency internal Next.js. Jangan jalankan `npm audit fix --force` tanpa review, karena pada saat audit terakhir perintah tersebut menyarankan downgrade breaking ke Next 9. Gunakan `npm run check` sebagai quality gate dan upgrade Next secara normal saat patch aman tersedia.
