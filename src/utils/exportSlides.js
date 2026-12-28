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

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

export async function exportAnimatedSlideVideo(
  nodeA,
  nodeB,
  filenameBase = 'slide-animado',
  preferShare = false
) {
  if (!nodeA || !nodeB) {
    throw new Error('No se encontraron los frames para el video.');
  }
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('Tu navegador no soporta grabación de video.');
  }

  const videoOpts = { width: 540, height: 675, pixelRatio: 2, cacheBust: true };
  const [urlA, urlB] = await Promise.all([toPng(nodeA, videoOpts), toPng(nodeB, videoOpts)]);
  const [imgA, imgB] = await Promise.all([loadImage(urlA), loadImage(urlB)]);

  const canvas = document.createElement('canvas');
  canvas.width = 1080;
  canvas.height = 1350;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(imgA, 0, 0, 1080, 1350);

  const mimeTypes = [
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm',
  ];
  const mimeType = mimeTypes.find((m) => MediaRecorder.isTypeSupported(m)) || '';
  const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';

  const stream = canvas.captureStream(30);
  const recorder = mimeType
    ? new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 6000000 })
    : new MediaRecorder(stream);

  const chunks = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const donePromise = new Promise((resolve) => {
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: mimeType || 'video/webm' });
      resolve(blob);
    };
  });

  recorder.start();

  // Alternate Frame A <-> Frame B every 220ms for ~3.96s (18 beats)
  let frame = 0;
  const timer = setInterval(() => {
    frame = frame === 0 ? 1 : 0;
    ctx.drawImage(frame === 0 ? imgA : imgB, 0, 0, 1080, 1350);
  }, 220);

  await new Promise((r) => setTimeout(r, 3960));
  clearInterval(timer);
  recorder.stop();

  const blob = await donePromise;
  const file = new File([blob], `${filenameBase}.${ext}`, { type: blob.type });

  if (preferShare && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Reel / Slide Animado' });
      return 'shared';
    } catch (err) {
      if (err?.name === 'AbortError') return 'cancelled';
    }
  }

  const blobUrl = URL.createObjectURL(blob);
  triggerDownload(blobUrl, `${filenameBase}.${ext}`);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
  return 'downloaded';
}
