export function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(file);
  });
}

async function renderScaledCanvas(
  img: HTMLImageElement,
  maxSide: number,
  quality: number,
): Promise<string | null> {
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.drawImage(img, 0, 0, width, height);
  const webp = canvas.toDataURL('image/webp', quality);
  if (webp.startsWith('data:image/webp')) {
    return webp;
  }
  return canvas.toDataURL('image/jpeg', quality);
}

/**
 * Compresses an uploaded image progressively so it stays well within Firestore's document budget.
 */
export async function compressImageToDataUrl(
  file: File,
  maxSide = 384,
  quality = 0.78,
  maxChars = 230_000,
): Promise<string> {
  if (file.type === 'image/svg+xml') {
    return readFileAsDataUrl(file);
  }

  const objectUrl = URL.createObjectURL(file);
  try {
    const img = new window.Image();
    img.src = objectUrl;
    await img.decode();

    const original = await readFileAsDataUrl(file);
    const attempt1 = await renderScaledCanvas(img, maxSide, quality);
    if (attempt1 && attempt1.length <= maxChars) {
      return attempt1.length < original.length ? attempt1 : original;
    }

    const attempt2 = await renderScaledCanvas(img, Math.min(maxSide, 256), Math.min(quality, 0.65));
    if (attempt2 && attempt2.length <= maxChars) {
      return attempt2;
    }

    const attempt3 = await renderScaledCanvas(img, 192, 0.55);
    if (attempt3) {
      return attempt3;
    }

    return attempt1 || original;
  } catch {
    return await readFileAsDataUrl(file);
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
