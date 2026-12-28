import { toPng } from 'html-to-image';
import JSZip from 'jszip';

const EXPORT_OPTS = {
  width: 540,
  height: 675,
  pixelRatio: 3, // 1620 x 2025 px (ultra-sharp 4:5 Instagram resolution)
  cacheBust: true,
};

function triggerDownload(url, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

async function dataUrlToFile(dataUrl, filename) {
  const res = await fetch(dataUrl);
  const blob = await res.blob();
  return new File([blob], filename, { type: 'image/png' });
}

export function canShareFiles(count = 1) {
  if (typeof navigator === 'undefined' || !navigator.share || !navigator.canShare) {
    return false;
  }
  try {
    const dummy = Array.from({ length: count }, (_, i) => new File(['x'], `s-${i}.png`, { type: 'image/png' }));
    return navigator.canShare({ files: dummy });
  } catch {
    return false;
  }
}

export async function exportSingleSlidePng(node, filename = 'slide-1.png', preferShare = false) {
  if (!node) throw new Error('No se encontró el lienzo del slide para exportar.');
  const dataUrl = await toPng(node, EXPORT_OPTS);

  if (preferShare && canShareFiles(1)) {
    const file = await dataUrlToFile(dataUrl, filename);
    try {
      await navigator.share({
        files: [file],
        title: 'Slide de Instagram',
      });
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled';
    }
  }

  triggerDownload(dataUrl, filename);
  return 'downloaded';
}

export async function shareAllSlidesAsPhotos(nodes, prefix = 'carrusel-ig') {
  if (!nodes || nodes.length === 0) {
    throw new Error('No hay slides para exportar.');
  }

  const files = [];
  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    if (!node) continue;
    const dataUrl = await toPng(node, EXPORT_OPTS);
    const indexStr = String(i + 1).padStart(2, '0');
    const file = await dataUrlToFile(dataUrl, `${prefix}-slide-${indexStr}.png`);
    files.push(file);
  }

  if (navigator.share && navigator.canShare && navigator.canShare({ files })) {
    try {
      await navigator.share({
        files,
        title: 'Carrusel para Instagram',
      });
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled';
      throw err;
    }
  }

  // Fallback: download each PNG individually (never a .zip)
  for (let i = 0; i < files.length; i += 1) {
    const url = URL.createObjectURL(files[i]);
    triggerDownload(url, files[i].name);
    setTimeout(() => URL.revokeObjectURL(url), 3000);
  }
  return 'downloaded';
}

export async function exportAllSlidesZip(nodes, prefix = 'carrusel-ig') {
  if (!nodes || nodes.length === 0) {
    throw new Error('No hay slides para exportar.');
  }
  const zip = new JSZip();

  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    if (!node) continue;
    const dataUrl = await toPng(node, EXPORT_OPTS);
    const base64 = dataUrl.split(',')[1];
    const indexStr = String(i + 1).padStart(2, '0');
    zip.file(`${prefix}-slide-${indexStr}.png`, base64, { base64: true });
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const blobUrl = URL.createObjectURL(blob);
  triggerDownload(blobUrl, `${prefix}.zip`);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
}
