import { toPng } from 'html-to-image';
import JSZip from 'jszip';

function triggerDownload(url, filename) {
  const link = document.createElement('a');
  link.download = filename;
  link.href = url;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export async function exportSingleSlidePng(node, filename = 'slide-1.png') {
  if (!node) throw new Error('No se encontró el lienzo del slide para exportar.');
  const dataUrl = await toPng(node, {
    width: 540,
    height: 675,
    pixelRatio: 2,
    cacheBust: true,
  });
  triggerDownload(dataUrl, filename);
}

export async function exportAllSlidesZip(nodes, prefix = 'carrusel-ig') {
  if (!nodes || nodes.length === 0) {
    throw new Error('No hay slides para exportar.');
  }
  const zip = new JSZip();

  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    if (!node) continue;
    const dataUrl = await toPng(node, {
      width: 540,
      height: 675,
      pixelRatio: 2,
      cacheBust: true,
    });
    const base64 = dataUrl.split(',')[1];
    const indexStr = String(i + 1).padStart(2, '0');
    zip.file(`${prefix}-slide-${indexStr}.png`, base64, { base64: true });
  }

  const blob = await zip.generateAsync({ type: 'blob' });
  const blobUrl = URL.createObjectURL(blob);
  triggerDownload(blobUrl, `${prefix}.zip`);
  setTimeout(() => URL.revokeObjectURL(blobUrl), 3000);
}
