# Prompt instalasi Isnanlab Lego Explainer

Salin prompt ini ke coding agent yang Anda gunakan.

```text
Pasang skill isnanlab-lego-explainer dari repo publik GitHub isnandev/isnanlab-lego-explainer. Jalankan setup sampai skill siap digunakan oleh coding agent yang didukung Skills CLI.

1. Periksa OS, arsitektur, dan ketersediaan Git, Node.js, npm, npx, pnpm, Python, dan FFmpeg. Di Windows, coba `py -3` jika `python` tidak tersedia. Untuk template, gunakan Node.js 24 LTS dan pnpm 11 sebagai kombinasi yang sudah teruji. Pertahankan versi yang kompatibel. Jika dependensi wajib belum tersedia, pasang dari sumber resmi sesuai OS, lalu periksa ulang. Python dan FFmpeg opsional untuk instalasi skill.

2. Pasang skill secara global untuk semua agent yang didukung:
   npx -y skills add isnandev/isnanlab-lego-explainer --skill isnanlab-lego-explainer --agent "*" --copy --yes --global

3. Jalankan `npx -y skills ls -g`. Periksa lokasi instalasi dan pastikan template Remotion dan Three.js, Character Creator, Human Voice, dan panduan review kualitas tersedia.

4. Jika saya meminta setup TTS lokal, periksa kompatibilitas Python, pip, FFmpeg, dan mesin TTS yang dipilih. Jika saya meminta setup Gemini dan API key belum tersedia, tanyakan dulu sebelum memulai setup dan gunakan mekanisme input rahasia. Billing perlu persetujuan saya.

5. Laporkan versi yang digunakan, agent yang menerima skill, dan lokasi instalasi. Jelaskan cara memanggil isnanlab-lego-explainer di agent yang saya gunakan. Jika ada kendala, sebutkan langkah yang masih tertunda.
```
