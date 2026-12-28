import { toPng } from 'html-to-image';
import JSZip from 'jszip';

function getExportOpts(aspect = '4:5', pixelRatio = 3) {
  return {
    width: 540,
    height: aspect === '9:16' ? 960 : 675,
    pixelRatio,
    cacheBust: true,
  };
}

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

export async function exportSingleSlidePng(node, filename = 'slide-1.png', preferShare = false, aspect = '4:5') {
  if (!node) throw new Error('No se encontró el lienzo del slide para exportar.');
  const dataUrl = await toPng(node, getExportOpts(aspect, 3));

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

export async function shareAllSlidesAsPhotos(nodes, prefix = 'carrusel-ig', aspect = '4:5') {
  if (!nodes || nodes.length === 0) {
    throw new Error('No hay slides para exportar.');
  }

  const files = [];
  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    if (!node) continue;
    const dataUrl = await toPng(node, getExportOpts(aspect, 3));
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

export async function exportAllSlidesZip(nodes, prefix = 'carrusel-ig', aspect = '4:5') {
  if (!nodes || nodes.length === 0) {
    throw new Error('No hay slides para exportar.');
  }
  const zip = new JSZip();

  for (let i = 0; i < nodes.length; i += 1) {
    const node = nodes[i];
    if (!node) continue;
    const dataUrl = await toPng(node, getExportOpts(aspect, 3));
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
  preferShare = false,
  aspect = '4:5'
) {
  if (!nodeA || !nodeB) {
    throw new Error('No se encontraron los frames para el video.');
  }
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('Tu navegador no soporta grabación de video.');
  }

  const outW = 1080;
  const outH = aspect === '9:16' ? 1920 : 1350;
  const videoOpts = getExportOpts(aspect, 2);
  const [urlA, urlB] = await Promise.all([toPng(nodeA, videoOpts), toPng(nodeB, videoOpts)]);
  const [imgA, imgB] = await Promise.all([loadImage(urlA), loadImage(urlB)]);

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(imgA, 0, 0, outW, outH);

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
    ctx.drawImage(frame === 0 ? imgA : imgB, 0, 0, outW, outH);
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

export async function exportFullReelVideo(
  nodesA,
  nodesB,
  filenameBase = 'reel-alejita-makeup',
  aspect = '9:16',
  sceneDurationMs = 1100,
  preferShare = false,
  audioUrl = null,
  withBeatAudio = true
) {
  const validPairs = nodesA
    .map((a, idx) => ({ a, b: nodesB[idx] || a }))
    .filter((pair) => Boolean(pair.a));
  if (validPairs.length === 0) {
    throw new Error('No hay escenas para exportar el Reel.');
  }
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('Tu navegador no soporta grabación de video.');
  }

  const outW = 1080;
  const outH = aspect === '9:16' ? 1920 : 1350;
  const videoOpts = getExportOpts(aspect, 2);

  const sceneImages = [];
  for (const pair of validPairs) {
    const [urlA, urlB] = await Promise.all([toPng(pair.a, videoOpts), toPng(pair.b, videoOpts)]);
    const [imgA, imgB] = await Promise.all([loadImage(urlA), loadImage(urlB)]);
    sceneImages.push({ imgA, imgB });
  }

  const canvas = document.createElement('canvas');
  canvas.width = outW;
  canvas.height = outH;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(sceneImages[0].imgA, 0, 0, outW, outH);

  let audioCtx = null;
  let audioSource = null;
  let combinedStream = canvas.captureStream(30);

  if (withBeatAudio || audioUrl) {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        audioCtx = new AudioCtx();
        const dest = audioCtx.createMediaStreamDestination();
        if (audioUrl) {
          const res = await fetch(audioUrl);
          const arr = await res.arrayBuffer();
          const buf = await audioCtx.decodeAudioData(arr);
          audioSource = audioCtx.createBufferSource();
          audioSource.buffer = buf;
          audioSource.loop = true;
          audioSource.connect(dest);
          audioSource.start();
        }
        const tracks = [...combinedStream.getVideoTracks(), ...dest.stream.getAudioTracks()];
        combinedStream = new MediaStream(tracks);
        combinedStream._audioDest = dest;
      }
    } catch {
      // Fallback to silent video if Web Audio fails
    }
  }

  const playPop = (freq = 520) => {
    if (!audioCtx || audioUrl || !combinedStream._audioDest) return;
    try {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.45, audioCtx.currentTime + 0.09);
      gain.gain.setValueAtTime(0.16, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.09);
      osc.connect(gain);
      gain.connect(combinedStream._audioDest);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.1);
    } catch {
      // ignore
    }
  };

  const mimeTypes = [
    'video/mp4;codecs=avc1.42E01E',
    'video/mp4',
    'video/webm;codecs=vp9',
    'video/webm',
  ];
  const mimeType = mimeTypes.find((m) => MediaRecorder.isTypeSupported(m)) || '';
  const ext = mimeType.includes('mp4') ? 'mp4' : 'webm';

  const recorder = mimeType
    ? new MediaRecorder(combinedStream, { mimeType, videoBitsPerSecond: 6500000 })
    : new MediaRecorder(combinedStream);

  const chunks = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const donePromise = new Promise((resolve) => {
    recorder.onstop = () => {
      resolve(new Blob(chunks, { type: mimeType || 'video/webm' }));
    };
  });

  recorder.start();

  for (let s = 0; s < sceneImages.length; s += 1) {
    const { imgA, imgB } = sceneImages[s];
    playPop(s % 2 === 0 ? 580 : 480);
    const beats = Math.max(2, Math.round(sceneDurationMs / 275));
    for (let b = 0; b < beats; b += 1) {
      ctx.drawImage(b % 2 === 0 ? imgA : imgB, 0, 0, outW, outH);
      await new Promise((r) => setTimeout(r, 275));
    }
  }

  recorder.stop();
  if (audioSource) {
    try {
      audioSource.stop();
    } catch {
      // ignore
    }
  }
  if (audioCtx) {
    try {
      await audioCtx.close();
    } catch {
      // ignore
    }
  }

  const blob = await donePromise;
  const file = new File([blob], `${filenameBase}.${ext}`, { type: blob.type });

  if (preferShare && navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({ files: [file], title: 'Reel 9:16 @alejita_makeup' });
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
