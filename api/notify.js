// api/notify.js
// Deploy folder ini ke Vercel. Endpoint ini otomatis jadi: https://domain-anda.vercel.app/api/notify
//
// Env variable yang WAJIB diisi di dashboard Vercel (Settings > Environment Variables):
//   TELEGRAM_BOT_TOKEN  -> token dari @BotFather
//   TELEGRAM_CHAT_ID    -> chat_id Anda (dari langkah getUpdates)
//
// Token TIDAK PERNAH dikirim ke browser, jadi aman.

export default async function handler(req, res) {
  // izinkan dipanggil dari halaman web manapun (bisa dipersempit ke domain Anda saja)
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { toko, nmid, nominal, waktu, trxId } = req.body || {};

  if (!nominal || !trxId) {
    return res.status(400).json({ error: 'Data transaksi tidak lengkap' });
  }

  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!token || !chatId) {
    return res.status(500).json({ error: 'Server belum dikonfigurasi (env variable kosong)' });
  }

  const text =
    `🔔 *PEMBAYARAN MASUK!* 🔔\n\n` +
    `Toko: ${toko || '-'}\n` +
    `Total: *Rp ${Number(nominal).toLocaleString('id-ID')}*\n` +
    `ID Trx: \`${trxId}\`\n` +
    `Waktu: ${waktu || '-'}\n\n` +
    `Cek segera ya!`;

  try {
    const tgResp = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text,
        parse_mode: 'Markdown'
      })
    });

    const tgData = await tgResp.json();

    if (!tgData.ok) {
      return res.status(502).json({ error: 'Gagal kirim ke Telegram', detail: tgData });
    }

    return res.status(200).json({ success: true });
  } catch (err) {
    return res.status(500).json({ error: 'Server error', detail: String(err) });
  }
}
