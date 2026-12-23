/**
 * Kompresi gambar otomatis di sisi browser sebelum dikirim ke Google Apps Script / Drive.
 * Digunakan KHUSUS untuk bukti foto jurnal "Gemar Belajar".
 */
export function compressImageToBase64(file, { maxWidth = 800, maxHeight = 800, quality = 0.72 } = {}) {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error('File foto tidak ditemukan.'));
      return;
    }
    if (!file.type || !file.type.startsWith('image/')) {
      reject(new Error('File harus berupa gambar (JPG, PNG, atau WebP).'));
      return;
    }
    if (file.size > 12 * 1024 * 1024) {
      reject(new Error('Ukuran foto terlalu besar (maksimal 12 MB sebelum kompresi).'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak dapat diproses.'));
      img.onload = () => {
        let { width, height } = img;
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL('image/jpeg', quality);
        const approxBytes = Math.round(((dataUrl.length - dataUrl.indexOf(',') - 1) * 3) / 4);
        const base64 = dataUrl.split(',')[1];
        resolve({
          dataUrl,
          base64,
          mimeType: 'image/jpeg',
          fileName: (file.name || 'bukti-belajar').replace(/\.[^.]+$/, '') + '.jpg',
          sizeKB: Math.max(1, Math.round(approxBytes / 1024)),
        });
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
