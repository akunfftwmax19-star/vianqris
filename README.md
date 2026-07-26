# VianQRIS - Notifikasi Telegram

## Cara Deploy (via Vercel, gratis)

1. Buat akun di https://vercel.com (bisa login pakai GitHub)
2. Upload folder ini ke GitHub repo baru, ATAU langsung drag-drop folder ini
   lewat Vercel CLI:
     npm i -g vercel
     cd vianqris-telegram
     vercel

3. Setelah deploy, buka Project Settings > Environment Variables, tambahkan:
     TELEGRAM_BOT_TOKEN = token dari @BotFather
     TELEGRAM_CHAT_ID   = chat_id kamu

4. Redeploy sekali lagi supaya env variable terbaca:
     vercel --prod

5. Vercel akan kasih URL, contoh:
     https://vianqris-telegram.vercel.app

   Endpoint notifikasinya jadi:
     https://vianqris-telegram.vercel.app/api/notify

6. Buka file qris-vian-store.html punya kamu, cari baris:
     const NOTIFY_URL = "";
   Ganti jadi:
     const NOTIFY_URL = "https://vianqris-telegram.vercel.app/api/notify";

Selesai. Setiap kasir tekan "Tandai sudah dibayar", notifikasi otomatis
masuk ke Telegram kamu.
