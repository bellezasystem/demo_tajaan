// Tetapan asas sistem.
window.KONFIGURASI = {
  nama: 'Masjid Al-Contoh',
  lotSehari: 30,
  hargaLot: 100,
  bilHari: 29,

  // imej/qr-contoh.png milik akaun ini. Di luar mod demo, QR hanya dipapar jika no. akaun dalam
  // Tetapan masih sama, supaya QR lama tidak kekal selepas akaun ditukar.
  akaunQr: '000000000000',

  // Telefon pertanyaan penaja, dipaparkan selepas hantar dan dalam resit.
  // Nombor rekaan.
  telefonContoh: '60100000000',
  telefon: [
    { peranan: 'Pengerusi', no: '010-000 0000' },
    { peranan: 'Bendahari', no: '010-000 0001' },
  ],

  // Nilai permulaan. Selepas sistem hidup, ubah melalui Admin > Tetapan.
  // 8 Februari 2027 ialah jangkaan 1 Ramadhan 1448H, tertakluk pengumuman rasmi.
  tetapanAsal: { mula: '2027-02-08', bank: 'Bank Contoh',
    noAkaun: '000000000000', namaAkaun: 'Masjid Al-Contoh' },

  // Laman ini sentiasa dalam MOD DEMO: tiada pangkalan data, tiada data dihantar ke mana-mana.
  firebase: null,
};
