import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  Eye,
  Film,
  FolderArchive,
  ImagePlus,
  Palette,
  Play,
  Plus,
  RotateCcw,
  RotateCw,
  Smartphone,
  Sparkles,
  Square,
  Trash2,
  Type,
  Wand2,
  X,
} from 'lucide-react';
import SlideCanvas from './components/SlideCanvas';
import {
  CAROUSEL_PACKS,
  DEFAULT_CAROUSEL,
  SLIDE_TEMPLATES,
  THEME_PRESETS,
  createSlideByTemplate,
} from './data/presets';
import {
  canShareFiles,
  exportAllSlidesZip,
  exportAnimatedSlideVideo,
  exportFullReelVideo,
  exportSingleSlidePng,
  shareAllSlidesAsPhotos,
} from './utils/exportSlides';
import {
  buildReelFromStoryboard,
  generateCarouselFromTopic,
  generateReelScript,
} from './utils/generateCarousel';

const STORAGE_KEY = 'carousel_studio_v13';

function readInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed.slides) && parsed.slides.length > 0 && parsed.theme) {
      return parsed;
    }
  } catch {
    // Ignore invalid storage
  }
  return null;
}

export default function App() {
  const saved = readInitialState();
  const [customPacks, setCustomPacks] = useState(saved?.customPacks || []);
  const allPacks = [...customPacks, ...CAROUSEL_PACKS];
  const [activePackId, setActivePackId] = useState(saved?.activePackId || CAROUSEL_PACKS[0].id);
  const [slides, setSlides] = useState(saved?.slides || DEFAULT_CAROUSEL);
  const [igCaption, setIgCaption] = useState(
    saved?.igCaption ?? CAROUSEL_PACKS[0].igCaption
  );
  const [igHashtags, setIgHashtags] = useState(
    saved?.igHashtags ?? CAROUSEL_PACKS[0].igHashtags
  );
  const [theme, setTheme] = useState(saved?.theme || THEME_PRESETS[0]);
  const [aspect, setAspect] = useState(saved?.aspect || '4:5');
  const [isPlayingReel, setIsPlayingReel] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('content');
  const [previewScale, setPreviewScale] = useState(0.76);
  const [igPreview, setIgPreview] = useState(false);
  const [selectedEl, setSelectedEl] = useState(null);
  const [animFrame, setAnimFrame] = useState(0);
  const [showTopicModal, setShowTopicModal] = useState(false);
  const [showReelWizard, setShowReelWizard] = useState(false);
  const [reelStep, setReelStep] = useState(1);
  const [reelScript, setReelScript] = useState(null);
  const [reelAudioUrl, setReelAudioUrl] = useState(null);
  const [reelAudioName, setReelAudioName] = useState('');
  const [reelPaceMs, setReelPaceMs] = useState(1100);
  const [reelVoicePreset, setReelVoicePreset] = useState('sweet');
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [showRedesignModal, setShowRedesignModal] = useState(false);
  const [topicInput, setTopicInput] = useState('');
  const [topicFormat, setTopicFormat] = useState('4:5');
  const [topicStyle, setTopicStyle] = useState('collage');
  const [topicAnimated, setTopicAnimated] = useState(true);
  const [topicImages, setTopicImages] = useState([]);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const [exporting, setExporting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const exportRefs = useRef([]);
  const exportRefsB = useRef([]);
  const reelAudioRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const animRefA = useRef(null);
  const animRefB = useRef(null);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (!isPlayingReel) {
      if (reelAudioRef.current) {
        reelAudioRef.current.pause();
        reelAudioRef.current.currentTime = 0;
      }
      return undefined;
    }
    if (reelAudioRef.current && reelAudioUrl) {
      reelAudioRef.current.play().catch(() => {});
    }
    if (slides.length <= 1) return undefined;
    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, reelPaceMs || 1100);
    return () => clearInterval(id);
  }, [isPlayingReel, slides.length, reelPaceMs, reelAudioUrl]);

  const effectiveScale =
    viewportWidth <= 600
      ? Math.min(previewScale, Math.max(0.42, (viewportWidth - 28) / 540))
      : aspect === '9:16'
        ? Math.min(previewScale, 0.58)
        : previewScale;

  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ customPacks, activePackId, slides, igCaption, igHashtags, theme, aspect })
      );
    } catch {
      // Ignore quota errors on large base64 images
    }
  }, [customPacks, activePackId, slides, igCaption, igHashtags, theme, aspect]);

  const handleSelectPack = (packId) => {
    const pack = allPacks.find((p) => p.id === packId);
    if (!pack) return;
    setActivePackId(pack.id);
    setSlides(pack.slides);
    setIgCaption(pack.igCaption || '');
    setIgHashtags(pack.igHashtags || '');
    setAspect(pack.aspect || '4:5');
    setIsPlayingReel(false);
    if (pack.theme) {
      setTheme(pack.theme);
    } else if (pack.themeId) {
      const found = THEME_PRESETS.find((t) => t.id === pack.themeId);
      if (found) setTheme(found);
    }
    setActiveIndex(0);
    setStatusMsg(`"${pack.name}" cargado`);
    setTimeout(() => setStatusMsg(''), 2200);
  };

  const handleRedesignCarousel = (targetTheme) => {
    if (!targetTheme) return;
    setTheme(targetTheme);
    setSlides((prev) =>
      prev.map((s) => ({
        ...s,
        positions: {},
      }))
    );
    setSelectedEl(null);
    setShowRedesignModal(false);
    setStatusMsg(`Carrusel rediseñado con "${targetTheme.name}"`);
    setTimeout(() => setStatusMsg(''), 2500);
  };

  const handleTopicImagesUpload = (fileList) => {
    const files = Array.from(fileList || []).slice(0, 4);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (ev.target?.result) {
          setTopicImages((prev) => [...prev.slice(0, 3), ev.target.result]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleGenerateFromTopic = (e) => {
    if (e) e.preventDefault();
    if (!topicInput.trim()) return;
    const generated = generateCarouselFromTopic({
      topic: topicInput,
      styleId: topicStyle,
      animated: topicAnimated,
      handle: currentSlide?.handle || '@alejita_makeup',
      images: topicImages,
      format: topicFormat,
    });
    setCustomPacks((prev) => [generated, ...prev]);
    setActivePackId(generated.id);
    setSlides(generated.slides);
    setTheme(generated.theme);
    setAspect(generated.aspect || topicFormat);
    setIsPlayingReel(false);
    setIgCaption(generated.igCaption);
    setIgHashtags(generated.igHashtags);
    setActiveIndex(0);
    setSelectedEl(null);
    setShowTopicModal(false);
    setTopicInput('');
    setTopicImages([]);
    setStatusMsg(`¡Carrusel "${generated.name}" creado!`);
    setTimeout(() => setStatusMsg(''), 3000);
  };

  const currentSlide = slides[activeIndex] || slides[0];

  useEffect(() => {
    if (!currentSlide?.animated) {
      setAnimFrame(0);
      return undefined;
    }
    const id = setInterval(() => {
      setAnimFrame((f) => (f === 0 ? 1 : 0));
    }, 220);
    return () => clearInterval(id);
  }, [currentSlide?.animated, activeIndex]);

  const handleExportVideo = async () => {
    try {
      setExporting(true);
      setStatusMsg('Grabando video Stop-Motion (4s)...');
      const result = await exportAnimatedSlideVideo(
        animRefA.current,
        animRefB.current,
        `alejita-slide-${activeIndex + 1}-animado`,
        viewportWidth <= 860
      );
      if (result === 'shared') {
        setStatusMsg('Toca "Guardar video" para enviarlo a Fotos');
      } else if (result === 'downloaded') {
        setStatusMsg('Video animado descargado (4 seg)');
      } else {
        setStatusMsg('');
      }
    } catch (err) {
      setStatusMsg(err.message || 'Error al grabar video');
    } finally {
      setExporting(false);
      setTimeout(() => setStatusMsg(''), 3400);
    }
  };

  const updateCurrentSlide = (patch) => {
    setSlides((prev) =>
      prev.map((s, idx) => (idx === activeIndex ? { ...s, ...patch } : s))
    );
  };

  const handleDeleteElement = (elKey) => {
    if (!elKey || !currentSlide) return;
    const isCustom = (currentSlide.customElements || []).some((el) => el.id === elKey);
    if (isCustom) {
      updateCurrentSlide({
        customElements: (currentSlide.customElements || []).filter((el) => el.id !== elKey),
      });
    } else {
      updateCurrentSlide({
        hiddenElements: { ...(currentSlide.hiddenElements || {}), [elKey]: true },
      });
    }
    setSelectedEl(null);
    setStatusMsg('Elemento eliminado');
    setTimeout(() => setStatusMsg(''), 1800);
  };

  const handleDuplicateElement = (elKey) => {
    if (!elKey || !currentSlide) return;
    const existingCustom = (currentSlide.customElements || []).find((el) => el.id === elKey);
    const newId = `el-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
    let newEl = null;

    if (existingCustom) {
      const pos = currentSlide.positions?.[elKey] || { x: 0, y: 0 };
      newEl = {
        ...existingCustom,
        id: newId,
        x: (existingCustom.x ?? 80) + pos.x + 24,
        y: (existingCustom.y ?? 140) + pos.y + 24,
      };
    } else {
      const pos = currentSlide.positions?.[elKey] || { x: 0, y: 0 };
      const baseX = 70 + pos.x + 24;
      const baseY = 160 + pos.y + 24;
      if (elKey === 'photo1' || elKey === 'photo2') {
        const src = elKey === 'photo1' ? currentSlide.photo1 : currentSlide.photo2;
        if (src) {
          newEl = { id: newId, type: 'photo', src, width: 200, height: 240, borderRadius: 12, x: baseX, y: baseY };
        }
      } else if (elKey === 'star') {
        newEl = { id: newId, type: 'sticker', kind: 'star', color: '#F5C7D8', x: baseX, y: baseY };
      } else if (elKey === 'bubble') {
        newEl = { id: newId, type: 'sticker', kind: 'bubble', label: ':)', color: '#64B5E8', x: baseX, y: baseY };
      } else {
        const textMap = {
          headline: currentSlide.headline || currentSlide.title || 'Titular',
          body: currentSlide.body || currentSlide.subtext || currentSlide.subtitle || 'Texto editable',
          handle: currentSlide.handle || '@alejita_makeup',
          pill: currentSlide.pillLabel || currentSlide.pill || currentSlide.label1 || 'Destacado',
          tag: currentSlide.tag || 'Makeup Notes',
          follow: currentSlide.followLabel || 'Follow',
          profileBar: currentSlide.handle || '@alejita_makeup',
          caption: currentSlide.caption || 'Nota editorial',
          header: currentSlide.scriptTitle || currentSlide.tag || 'Sección',
        };
        const txt = textMap[elKey] || 'Elemento duplicado';
        newEl = {
          id: newId,
          type: 'text',
          text: txt,
          fontSize: elKey === 'headline' ? 32 : elKey === 'body' ? 18 : 16,
          fontWeight: elKey === 'headline' ? 800 : 600,
          color: theme.ink,
          bg: elKey === 'pill' || elKey === 'handle' ? theme.accentBg : undefined,
          x: baseX,
          y: baseY,
        };
      }
    }

    if (!newEl) return;
    updateCurrentSlide({
      customElements: [...(currentSlide.customElements || []), newEl],
    });
    setSelectedEl(newId);
    setStatusMsg('Elemento duplicado');
    setTimeout(() => setStatusMsg(''), 1800);
  };

  const handleTransformElement = (elKey, patch) => {
    if (!elKey || !currentSlide) return;
    const prevTr = currentSlide.transforms?.[elKey] || {};
    updateCurrentSlide({
      transforms: {
        ...(currentSlide.transforms || {}),
        [elKey]: { ...prevTr, ...patch },
      },
    });
  };

  const handleStyleElement = (elKey, patch) => {
    if (!elKey || !currentSlide) return;
    const isCustom = (currentSlide.customElements || []).some((el) => el.id === elKey);
    if (isCustom) {
      updateCurrentSlide({
        customElements: (currentSlide.customElements || []).map((el) =>
          el.id === elKey ? { ...el, ...patch } : el
        ),
      });
    } else {
      const prevStyle = currentSlide.elementStyles?.[elKey] || {};
      updateCurrentSlide({
        elementStyles: {
          ...(currentSlide.elementStyles || {}),
          [elKey]: { ...prevStyle, ...patch },
        },
      });
    }
  };

  const handleResetElement = (elKey) => {
    if (!elKey || !currentSlide) return;
    const nextPos = { ...(currentSlide.positions || {}) };
    delete nextPos[elKey];
    const nextTr = { ...(currentSlide.transforms || {}) };
    delete nextTr[elKey];
    const nextStyles = { ...(currentSlide.elementStyles || {}) };
    delete nextStyles[elKey];
    updateCurrentSlide({ positions: nextPos, transforms: nextTr, elementStyles: nextStyles });
  };

  const handleAddTextElement = () => {
    const id = `el-${Date.now()}`;
    const newEl = {
      id,
      type: 'text',
      text: 'Doble clic para editar',
      fontSize: 26,
      fontWeight: 700,
      color: theme.ink,
      x: 110,
      y: 260,
    };
    updateCurrentSlide({ customElements: [...(currentSlide.customElements || []), newEl] });
    setSelectedEl(id);
  };

  const handleAddPhotoElement = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (!ev.target?.result) return;
      const id = `el-${Date.now()}`;
      const newEl = {
        id,
        type: 'photo',
        src: ev.target.result,
        width: 210,
        height: 250,
        borderRadius: 14,
        x: 150,
        y: 200,
      };
      updateCurrentSlide({ customElements: [...(currentSlide.customElements || []), newEl] });
      setSelectedEl(id);
    };
    reader.readAsDataURL(file);
  };

  const handleAddStickerElement = (kind, label) => {
    const id = `el-${Date.now()}`;
    const newEl = {
      id,
      type: 'sticker',
      kind,
      label,
      color: kind === 'star' ? '#F5C7D8' : '#64B5E8',
      x: 200,
      y: 260,
    };
    updateCurrentSlide({ customElements: [...(currentSlide.customElements || []), newEl] });
    setSelectedEl(id);
  };

  const handleRestoreHiddenElements = () => {
    updateCurrentSlide({ hiddenElements: {} });
    setStatusMsg('Elementos restaurados');
    setTimeout(() => setStatusMsg(''), 1800);
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (!selectedEl) return;
      if (e.key === 'Delete' || e.key === 'Backspace') {
        e.preventDefault();
        handleDeleteElement(selectedEl);
      } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'd') {
        e.preventDefault();
        handleDuplicateElement(selectedEl);
      } else if (e.key === 'Escape') {
        setSelectedEl(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const applyHandleToAll = (newHandle) => {
    setSlides((prev) => prev.map((s) => ({ ...s, handle: newHandle })));
    setStatusMsg('Usuario aplicado a todos los slides');
    setTimeout(() => setStatusMsg(''), 2200);
  };

  const handleAddSlide = () => {
    const newSlide = createSlideByTemplate('image-tip', currentSlide?.handle || '@alejita_makeup');
    setSlides((prev) => {
      const next = [...prev];
      next.splice(activeIndex + 1, 0, newSlide);
      return next;
    });
    setActiveIndex(activeIndex + 1);
  };

  const handleDuplicateSlide = (idx) => {
    const source = slides[idx];
    const copy = {
      ...source,
      id: `slide-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    };
    setSlides((prev) => {
      const next = [...prev];
      next.splice(idx + 1, 0, copy);
      return next;
    });
    setActiveIndex(idx + 1);
  };

  const handleDeleteSlide = (idx) => {
    if (slides.length <= 1) return;
    setSlides((prev) => prev.filter((_, i) => i !== idx));
    setActiveIndex((prevIdx) => {
      if (prevIdx >= slides.length - 1) return Math.max(0, slides.length - 2);
      if (prevIdx > idx) return prevIdx - 1;
      return prevIdx;
    });
  };

  const handleMoveSlide = (idx, direction) => {
    const target = idx + direction;
    if (target < 0 || target >= slides.length) return;
    setSlides((prev) => {
      const next = [...prev];
      const [item] = next.splice(idx, 1);
      next.splice(target, 0, item);
      return next;
    });
    setActiveIndex(target);
  };

  const handleImageUpload = (field, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      updateCurrentSlide(
        field === 'image1'
          ? { image1: e.target.result, cutoutPrefix: undefined }
          : { [field]: e.target.result }
      );
    };
    reader.readAsDataURL(file);
  };

  const handleResetTemplate = () => {
    setSlides(DEFAULT_CAROUSEL);
    setTheme(THEME_PRESETS[0]);
    setActiveIndex(0);
    setStatusMsg('Plantilla restablecida');
    setTimeout(() => setStatusMsg(''), 2200);
  };

  const handleExportCurrent = async () => {
    try {
      setExporting(true);
      setStatusMsg('Generando imagen HD...');
      const node = exportRefs.current[activeIndex];
      const result = await exportSingleSlidePng(
        node,
        `${aspect === '9:16' ? 'reel' : 'carrusel'}-slide-${activeIndex + 1}.png`,
        viewportWidth <= 860,
        aspect
      );
      if (result === 'shared') {
        setStatusMsg('Listo: elige "Guardar imagen" para enviarla a Fotos');
      } else if (result === 'downloaded') {
        setStatusMsg(`Slide descargado en HD (${aspect})`);
      } else {
        setStatusMsg('');
      }
    } catch (err) {
      setStatusMsg(err.message || 'Error al exportar');
    } finally {
      setExporting(false);
      setTimeout(() => setStatusMsg(''), 3200);
    }
  };

  const handleSaveAllToPhotos = async () => {
    try {
      setExporting(true);
      setStatusMsg('Preparando todas las fotos en HD...');
      const nodes = slides.map((_, idx) => exportRefs.current[idx]);
      const result = await shareAllSlidesAsPhotos(nodes, 'carrusel-alejita', aspect);
      if (result === 'shared') {
        setStatusMsg('Toca "Guardar imágenes" para enviarlas a Fotos');
      } else if (result === 'downloaded') {
        setStatusMsg(`${slides.length} fotos PNG descargadas en HD`);
      } else {
        setStatusMsg('');
      }
    } catch (err) {
      setStatusMsg(err.message || 'Error al exportar fotos');
    } finally {
      setExporting(false);
      setTimeout(() => setStatusMsg(''), 3400);
    }
  };

  const handleExportAll = async () => {
    try {
      setExporting(true);
      setStatusMsg('Generando ZIP en HD...');
      const nodes = slides.map((_, idx) => exportRefs.current[idx]);
      await exportAllSlidesZip(nodes, 'carrusel-instagram', aspect);
      setStatusMsg(`${slides.length} slides exportados en ZIP (HD)`);
    } catch (err) {
      setStatusMsg(err.message || 'Error al exportar ZIP');
    } finally {
      setExporting(false);
      setTimeout(() => setStatusMsg(''), 3000);
    }
  };

  const handleExportFullReel = async () => {
    try {
      setExporting(true);
      setStatusMsg(`Renderizando Reel completo (${slides.length} escenas, ~${Math.round(slides.length * 1.5)}s)...`);
      const nodesA = slides.map((_, idx) => exportRefs.current[idx]);
      const nodesB = slides.map((_, idx) => exportRefsB.current[idx]);
      const result = await exportFullReelVideo(
        nodesA,
        nodesB,
        `reel-alejita-${aspect === '9:16' ? '9x16' : '4x5'}`,
        aspect,
        reelPaceMs || 1100,
        viewportWidth <= 860,
        reelAudioUrl,
        true
      );
      if (result === 'shared') {
        setStatusMsg('Reel listo para guardar o subir a Instagram');
      } else if (result === 'downloaded') {
        setStatusMsg('Reel completo descargado en HD');
      } else {
        setStatusMsg('');
      }
    } catch (err) {
      setStatusMsg(err.message || 'Error al exportar Reel');
    } finally {
      setExporting(false);
      setTimeout(() => setStatusMsg(''), 3600);
    }
  };

  const getSlideSummary = (slide) => {
    return (
      slide.headline ||
      slide.scriptTitle ||
      slide.tag ||
      slide.body ||
      'Slide sin título'
    );
  };

  return (
    <div className="studio-shell">
      {/* Top Bar */}
      <header className="studio-topbar">
        <div className="brand-group">
          <div className="brand-mark">CS</div>
          <div>
            <h1 className="brand-title">Carousel Studio</h1>
            <p className="brand-sub">
              {aspect === '9:16' ? 'Modo Reels 9:16 para Instagram' : 'Creador de carruseles 4:5 para Instagram'}
            </p>
          </div>
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="btn btn-soft"
            onClick={() => {
              setTopicFormat('4:5');
              if (topicStyle === 'reel-scrapbook') setTopicStyle('collage');
              setShowTopicModal(true);
            }}
            title="Escribe un tema y crea un carrusel 4:5 completo automáticamente"
          >
            <Wand2 size={15} />
            Crear Carrusel
          </button>
          <button
            type="button"
            className="btn btn-soft"
            onClick={() => {
              setReelStep(1);
              setReelScript(null);
              setTopicStyle('reel-scrapbook');
              setTopicAnimated(true);
              setShowReelWizard(true);
            }}
            title="Crea tu Reel paso a paso: 1. Guion → 2. Storyboard → 3. Audio → 4. Animación"
          >
            <Film size={15} />
            Crear Reel
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setShowRedesignModal(true)}
            title="Cambia el estilo y diseño de tu carrusel actual sin perder tus textos ni fotos"
          >
            <Palette size={15} />
            Rediseñar
          </button>
          <span className="topbar-divider" aria-hidden="true" />
          <select
            aria-label="Seleccionar carrusel listo"
            className="btn"
            value={activePackId}
            onChange={(e) => handleSelectPack(e.target.value)}
            style={{ paddingRight: '10px', maxWidth: viewportWidth > 860 ? '190px' : undefined, textOverflow: 'ellipsis' }}
          >
            {allPacks.map((pack) => (
              <option key={pack.id} value={pack.id}>
                Carrusel: {pack.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn"
            onClick={() => {
              const next = aspect === '4:5' ? '9:16' : '4:5';
              setAspect(next);
              setIsPlayingReel(false);
            }}
            title="Cambiar entre formato Carrusel 4:5 y Reel vertical 9:16"
          >
            {aspect === '9:16' ? '🎬 9:16 Reel' : '🖼️ 4:5 Carrusel'}
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => setIsPlayingReel((p) => !p)}
            title="Reproducir todas las escenas en secuencia"
          >
            {isPlayingReel ? <Square size={14} /> : <Play size={14} />}
            {isPlayingReel ? 'Stop' : 'Play'}
          </button>
          <span className="topbar-divider" aria-hidden="true" />
          <button
            type="button"
            className="btn btn-soft"
            onClick={handleExportFullReel}
            disabled={exporting}
            title="Exportar todas las escenas juntas como un Reel en video (9:16 / 4:5)"
          >
            <Film size={15} />
            Reel Video
          </button>
          <button
            type="button"
            className="btn btn-soft"
            onClick={handleExportCurrent}
            disabled={exporting}
          >
            <Download size={15} />
            PNG
          </button>
          {currentSlide?.animated && (
            <button
              type="button"
              className="btn btn-soft"
              onClick={handleExportVideo}
              disabled={exporting}
              title="Descargar solo este slide como video animado"
            >
              <Film size={15} />
              Clip
            </button>
          )}
          {viewportWidth <= 860 || canShareFiles(slides.length) ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSaveAllToPhotos}
              disabled={exporting}
            >
              <ImagePlus size={15} />
              Guardar Fotos ({slides.length})
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleExportAll}
              disabled={exporting}
            >
              <FolderArchive size={15} />
              Descargar ZIP ({slides.length})
            </button>
          )}
          <button
            type="button"
            className="btn btn-icon"
            onClick={handleResetTemplate}
            title="Restablecer plantilla original"
            aria-label="Restablecer"
          >
            <RotateCcw size={15} />
          </button>
        </div>
      </header>

      {/* Main 3-Column Studio */}
      <main className="studio-workspace">
        {/* Left: Slides List */}
        <aside className="panel-left">
          <div className="panel-header">
            <h2 className="panel-title">Slides ({slides.length})</h2>
            <button
              type="button"
              className="btn btn-soft"
              style={{ height: '30px', padding: '0 10px', fontSize: '12px' }}
              onClick={handleAddSlide}
            >
              <Plus size={14} />
              Añadir
            </button>
          </div>

          <div className="panel-scroll">
            <div className="slide-list">
              {slides.map((s, idx) => {
                const tpl = SLIDE_TEMPLATES.find((t) => t.id === s.template);
                return (
                  <div
                    key={s.id}
                    className={`slide-thumb-card ${idx === activeIndex ? 'active' : ''}`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <div className="slide-mini-canvas" aria-hidden="true">
                      <SlideCanvas slide={s} theme={theme} scale={0.1} />
                    </div>
                    <div className="slide-thumb-info">
                      <div className="slide-thumb-top">
                        <span className="slide-badge">Slide {idx + 1}</span>
                        <div className="slide-thumb-actions" onClick={(e) => e.stopPropagation()}>
                          <button
                            type="button"
                            className="mini-icon-btn"
                            title="Subir"
                            disabled={idx === 0}
                            onClick={() => handleMoveSlide(idx, -1)}
                          >
                            <ArrowUp size={12} />
                          </button>
                          <button
                            type="button"
                            className="mini-icon-btn"
                            title="Bajar"
                            disabled={idx === slides.length - 1}
                            onClick={() => handleMoveSlide(idx, 1)}
                          >
                            <ArrowDown size={12} />
                          </button>
                          <button
                            type="button"
                            className="mini-icon-btn"
                            title="Duplicar"
                            onClick={() => handleDuplicateSlide(idx)}
                          >
                            <Copy size={12} />
                          </button>
                          <button
                            type="button"
                            className="mini-icon-btn"
                            title="Eliminar"
                            disabled={slides.length <= 1}
                            onClick={() => handleDeleteSlide(idx)}
                          >
                            <Trash2 size={12} />
                          </button>
                        </div>
                      </div>
                      <div className="slide-thumb-preview">{getSlideSummary(s)}</div>
                      <div className="slide-thumb-meta">{tpl?.label || s.template}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Center: Live Canvas Preview */}
        <section className="stage-area">
          <div className="stage-toolbar">
            <button
              type="button"
              className="mini-icon-btn"
              disabled={activeIndex === 0}
              onClick={() => setActiveIndex((i) => Math.max(0, i - 1))}
              aria-label="Slide anterior"
            >
              <ChevronLeft size={16} />
            </button>
            <span className="stage-counter">
              {activeIndex + 1} / {slides.length}
            </span>
            <button
              type="button"
              className="mini-icon-btn"
              disabled={activeIndex === slides.length - 1}
              onClick={() => setActiveIndex((i) => Math.min(slides.length - 1, i + 1))}
              aria-label="Slide siguiente"
            >
              <ChevronRight size={16} />
            </button>

            <span style={{ width: '1px', height: '16px', background: 'var(--ui-border)' }} />

            <button
              type="button"
              className="mini-icon-btn"
              title="Texto más pequeño"
              onClick={() =>
                updateCurrentSlide({
                  fontScale: Math.max(0.75, Number(((currentSlide.fontScale || 1) - 0.08).toFixed(2))),
                })
              }
              style={{ fontSize: '11px', fontWeight: 700, width: '26px' }}
            >
              A-
            </button>
            <button
              type="button"
              className="mini-icon-btn"
              title="Texto más grande"
              onClick={() =>
                updateCurrentSlide({
                  fontScale: Math.min(1.35, Number(((currentSlide.fontScale || 1) + 0.08).toFixed(2))),
                })
              }
              style={{ fontSize: '12px', fontWeight: 700, width: '26px' }}
            >
              A+
            </button>
            {currentSlide.positions && Object.keys(currentSlide.positions).length > 0 && (
              <button
                type="button"
                className="ig-toggle-btn"
                title="Devolver elementos a su posición original"
                onClick={() => updateCurrentSlide({ positions: {} })}
              >
                Reacomodar
              </button>
            )}

            <span style={{ width: '1px', height: '16px', background: 'var(--ui-border)' }} />

            <button
              type="button"
              className={`ig-toggle-btn ${currentSlide?.animated ? 'active' : ''}`}
              onClick={() => updateCurrentSlide({ animated: !currentSlide?.animated })}
              title="Activar animación Stop-Motion estilo Pinterest"
            >
              <Sparkles size={13} />
              Stop-Motion
            </button>

            <button
              type="button"
              className={`ig-toggle-btn ${igPreview ? 'active' : ''}`}
              onClick={() => setIgPreview((v) => !v)}
              title="Previsualizar en marco de Instagram"
            >
              <Smartphone size={13} />
              Vista IG
            </button>

            {viewportWidth > 600 && (
              <>
                <span style={{ width: '1px', height: '16px', background: 'var(--ui-border)' }} />
                <select
                  aria-label="Zoom de vista previa"
                  value={previewScale}
                  onChange={(e) => setPreviewScale(Number(e.target.value))}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--ui-text-muted)',
                    cursor: 'pointer',
                  }}
                >
                  <option value={0.62}>62%</option>
                  <option value={0.76}>76%</option>
                  <option value={0.9}>90%</option>
                </select>
              </>
            )}
          </div>

          {/* Canva Contextual Toolbar & Add Elements Bar */}
          <div
            className="canva-toolbar-bar"
            onClick={(e) => e.stopPropagation()}
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '6px',
              padding: '6px 10px',
              marginBottom: '10px',
              borderRadius: '999px',
              backgroundColor: 'rgba(255,255,255,0.92)',
              border: '1px solid rgba(28, 25, 23, 0.1)',
              boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
              maxWidth: '100%',
            }}
          >
            {selectedEl ? (
              <>
                {(() => {
                  const customTextEl = (currentSlide.customElements || []).find(
                    (el) => el.id === selectedEl && el.type === 'text'
                  );
                  const builtInFieldMap = {
                    tag: 'tag',
                    follow: 'followLabel',
                    headline: currentSlide.headline !== undefined ? 'headline' : 'title',
                    body: currentSlide.body !== undefined ? 'body' : 'subtext',
                    handle: 'handle',
                    pill: currentSlide.pillLabel !== undefined ? 'pillLabel' : 'pill',
                    caption: 'caption',
                  };
                  const field = builtInFieldMap[selectedEl];
                  const val = customTextEl
                    ? customTextEl.text || ''
                    : field
                      ? currentSlide[field] ?? (selectedEl === 'tag' ? 'Makeup Notes' : selectedEl === 'follow' ? 'Follow' : '')
                      : null;

                  if (val === null) {
                    return (
                      <span style={{ fontSize: '11px', fontWeight: 700, color: '#7C3AED', padding: '0 4px' }}>
                        Editando elemento
                      </span>
                    );
                  }
                  return (
                    <input
                      type="text"
                      value={val}
                      placeholder="Editar texto..."
                      onChange={(e) => {
                        const nextVal = e.target.value;
                        if (customTextEl) {
                          updateCurrentSlide({
                            customElements: (currentSlide.customElements || []).map((el) =>
                              el.id === selectedEl ? { ...el, text: nextVal } : el
                            ),
                          });
                        } else if (field) {
                          updateCurrentSlide({ [field]: nextVal });
                        }
                      }}
                      style={{
                        border: '1.5px solid #7C3AED',
                        borderRadius: '999px',
                        padding: '3px 10px',
                        fontSize: '12px',
                        fontWeight: 600,
                        maxWidth: '170px',
                        outline: 'none',
                        backgroundColor: '#FFFFFF',
                        color: '#1E1E1E',
                      }}
                    />
                  );
                })()}
                {selectedEl === 'diagram' && (
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '4px 8px', fontSize: '11.5px', color: '#7C3AED', fontWeight: 700 }}
                    onClick={() => {
                      const order = ['flowchart', 'pyramid', 'venn', 'matrix', 'lighting'];
                      const curr = currentSlide.diagramType || 'flowchart';
                      const nextType = order[(order.indexOf(curr) + 1) % order.length];
                      updateCurrentSlide({ diagramType: nextType, diagramNodes: undefined });
                      setStatusMsg(`Diagrama regenerado (${nextType})`);
                      setTimeout(() => setStatusMsg(''), 1800);
                    }}
                    title="Cambiar tipo de diagrama"
                  >
                    🔄 Regenerar
                  </button>
                )}
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 8px', fontSize: '11.5px' }}
                  onClick={() => handleDuplicateElement(selectedEl)}
                  title="Duplicar (Ctrl+D)"
                >
                  <Copy size={13} /> Duplicar
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 8px', fontSize: '11.5px', color: '#DC2626' }}
                  onClick={() => handleDeleteElement(selectedEl)}
                  title="Eliminar (Supr)"
                >
                  <Trash2 size={13} /> Eliminar
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 7px', fontSize: '11.5px' }}
                  onClick={() =>
                    handleTransformElement(selectedEl, {
                      zIndex: (currentSlide.transforms?.[selectedEl]?.zIndex ?? 10) + 1,
                    })
                  }
                  title="Traer adelante"
                >
                  <ArrowUp size={13} />
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 7px', fontSize: '11.5px' }}
                  onClick={() =>
                    handleTransformElement(selectedEl, {
                      zIndex: Math.max(0, (currentSlide.transforms?.[selectedEl]?.zIndex ?? 10) - 1),
                    })
                  }
                  title="Enviar atrás"
                >
                  <ArrowDown size={13} />
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 7px', fontSize: '11.5px' }}
                  onClick={() =>
                    handleTransformElement(selectedEl, {
                      scale: Math.max(0.35, Number(((currentSlide.transforms?.[selectedEl]?.scale ?? 1) - 0.1).toFixed(2))),
                    })
                  }
                  title="Reducir tamaño"
                >
                  A-
                </button>
                <span style={{ fontSize: '11px', fontWeight: 700, minWidth: '34px', textAlign: 'center' }}>
                  {Math.round((currentSlide.transforms?.[selectedEl]?.scale ?? 1) * 100)}%
                </span>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 7px', fontSize: '11.5px' }}
                  onClick={() =>
                    handleTransformElement(selectedEl, {
                      scale: Math.min(2.6, Number(((currentSlide.transforms?.[selectedEl]?.scale ?? 1) + 0.1).toFixed(2))),
                    })
                  }
                  title="Aumentar tamaño"
                >
                  A+
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 7px', fontSize: '11.5px' }}
                  onClick={() =>
                    handleTransformElement(selectedEl, {
                      rotate: (currentSlide.transforms?.[selectedEl]?.rotate ?? 0) - 15,
                    })
                  }
                  title="Rotar -15°"
                >
                  <RotateCcw size={13} />
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 7px', fontSize: '11.5px' }}
                  onClick={() =>
                    handleTransformElement(selectedEl, {
                      rotate: (currentSlide.transforms?.[selectedEl]?.rotate ?? 0) + 15,
                    })
                  }
                  title="Rotar +15°"
                >
                  <RotateCw size={13} />
                </button>
                <label
                  title="Cambiar color"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', cursor: 'pointer', padding: '0 4px' }}
                >
                  <input
                    type="color"
                    value={
                      currentSlide.elementStyles?.[selectedEl]?.color ||
                      (currentSlide.customElements || []).find((el) => el.id === selectedEl)?.color ||
                      theme.ink
                    }
                    onChange={(e) => handleStyleElement(selectedEl, { color: e.target.value })}
                    style={{ width: '20px', height: '20px', border: 'none', background: 'none', cursor: 'pointer', padding: 0 }}
                  />
                </label>
                <select
                  aria-label="Animación del componente"
                  title="Cambiar animación del componente"
                  value={
                    currentSlide.elementStyles?.[selectedEl]?.animation ||
                    (currentSlide.customElements || []).find((el) => el.id === selectedEl)?.animation ||
                    ''
                  }
                  onChange={(e) => handleStyleElement(selectedEl, { animation: e.target.value })}
                  style={{
                    height: '26px',
                    borderRadius: '8px',
                    border: '1px solid var(--ui-border)',
                    backgroundColor: '#FFF7F4',
                    color: 'var(--ui-ink)',
                    fontSize: '11.5px',
                    fontWeight: 700,
                    padding: '0 6px',
                    cursor: 'pointer',
                  }}
                >
                  <option value="">✨ Animación</option>
                  <option value="none">Sin animación</option>
                  <option value="pop">Pop ✨</option>
                  <option value="bounce">Rebote 🏀</option>
                  <option value="float">Flotar 🎈</option>
                  <option value="wiggle">Stop-Motion 🎞️</option>
                  <option value="slide-up">Subir ⬆️</option>
                  <option value="slide-left">Deslizar ⬅️</option>
                  <option value="zoom">Zoom 🔍</option>
                  <option value="pulse">Latido 💓</option>
                  <option value="spin">Giro 🌀</option>
                </select>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 7px', fontSize: '11px' }}
                  onClick={() => handleResetElement(selectedEl)}
                  title="Restablecer posición y tamaño"
                >
                  Reset
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 7px', fontSize: '11px' }}
                  onClick={() => setSelectedEl(null)}
                  title="Deseleccionar"
                >
                  <X size={13} />
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 9px', fontSize: '11.5px' }}
                  onClick={handleAddTextElement}
                >
                  <Type size={13} /> + Texto
                </button>
                <label
                  className="btn-ghost"
                  style={{ padding: '4px 9px', fontSize: '11.5px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                >
                  <ImagePlus size={13} /> + Foto
                  <input
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={(e) => {
                      if (e.target.files?.[0]) handleAddPhotoElement(e.target.files[0]);
                      e.target.value = '';
                    }}
                  />
                </label>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 9px', fontSize: '11.5px' }}
                  onClick={() => handleAddStickerElement('star', '★')}
                >
                  <Sparkles size={13} /> + Estrella
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 9px', fontSize: '11.5px' }}
                  onClick={() => handleAddStickerElement('emoji', '💋')}
                >
                  💋 + Beso
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  style={{ padding: '4px 9px', fontSize: '11.5px' }}
                  onClick={() => handleAddStickerElement('emoji', '🎀')}
                >
                  🎀 + Moño
                </button>
                {Object.keys(currentSlide.hiddenElements || {}).some((k) => currentSlide.hiddenElements[k]) && (
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '4px 9px', fontSize: '11.5px', color: '#7C3AED' }}
                    onClick={handleRestoreHiddenElements}
                  >
                    <Eye size={13} /> Restaurar ocultos
                  </button>
                )}
              </>
            )}
          </div>

          {igPreview ? (
            <div className="ig-frame-shell">
              <div className="ig-frame-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div className="ig-avatar">AM</div>
                  <span style={{ fontSize: '12.5px', fontWeight: 700 }}>
                    {(currentSlide.handle || '@alejita_makeup').replace(/^@/, '')}
                  </span>
                </div>
                <span style={{ fontSize: '11px', fontWeight: 600, color: '#8e8e8e' }}>
                  {activeIndex + 1}/{slides.length}
                </span>
              </div>
              <div className="canvas-frame-wrapper" onClick={() => setSelectedEl(null)}>
                <SlideCanvas
                  slide={currentSlide}
                  theme={theme}
                  scale={effectiveScale}
                  aspect={aspect}
                  editable
                  selectedEl={selectedEl}
                  onSelectEl={setSelectedEl}
                  onUpdateSlide={updateCurrentSlide}
                  onDuplicateEl={handleDuplicateElement}
                  onDeleteEl={handleDeleteElement}
                  animFrame={animFrame}
                />
              </div>
            </div>
          ) : (
            <div className="canvas-frame-wrapper" onClick={() => setSelectedEl(null)}>
              <SlideCanvas
                slide={currentSlide}
                theme={theme}
                scale={effectiveScale}
                aspect={aspect}
                editable
                selectedEl={selectedEl}
                onSelectEl={setSelectedEl}
                onUpdateSlide={updateCurrentSlide}
                onDuplicateEl={handleDuplicateElement}
                onDeleteEl={handleDeleteElement}
                animFrame={animFrame}
              />
            </div>
          )}

          <div className="stage-dots">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                className={`stage-dot ${idx === activeIndex ? 'active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ir al slide ${idx + 1}`}
              />
            ))}
          </div>
        </section>

        {/* Right: Inspector */}
        <aside className="panel-right">
          <div className="tabs-wrap">
            <div className="tabs-row">
              <button
                type="button"
                className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
                onClick={() => setActiveTab('content')}
              >
                Contenido
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === 'media' ? 'active' : ''}`}
                onClick={() => setActiveTab('media')}
              >
                Fotos
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === 'style' ? 'active' : ''}`}
                onClick={() => setActiveTab('style')}
              >
                Estilo
              </button>
              <button
                type="button"
                className={`tab-btn ${activeTab === 'caption' ? 'active' : ''}`}
                onClick={() => setActiveTab('caption')}
              >
                Copy IG
              </button>
            </div>
          </div>

          <div className="panel-scroll">
            {activeTab === 'content' && (
              <div>
                <div className="form-group">
                  <label className="form-label">Diseño del slide</label>
                  <div className="template-grid">
                    {SLIDE_TEMPLATES.map((tpl) => (
                      <button
                        key={tpl.id}
                        type="button"
                        className={`template-chip ${
                          currentSlide.template === tpl.id ? 'active' : ''
                        }`}
                        onClick={() => updateCurrentSlide({ template: tpl.id })}
                      >
                        <div>{tpl.label}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {(currentSlide.template === 'cover' || currentSlide.template === 'cta') && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="input-headline">
                      Titular principal
                    </label>
                    <textarea
                      id="input-headline"
                      className="form-textarea"
                      value={currentSlide.headline}
                      onChange={(e) => updateCurrentSlide({ headline: e.target.value })}
                    />
                  </div>
                )}

                {(currentSlide.template === 'cover' ||
                  currentSlide.template === 'cta' ||
                  currentSlide.template === 'quote') && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="input-pill">
                      Etiqueta destacada (sticker)
                    </label>
                    <input
                      id="input-pill"
                      type="text"
                      className="form-input"
                      value={currentSlide.pillLabel}
                      onChange={(e) => updateCurrentSlide({ pillLabel: e.target.value })}
                      placeholder="Ej: ¿qué necesito?"
                    />
                  </div>
                )}

                {currentSlide.template !== 'cover' && currentSlide.template !== 'cta' && (
                  <>
                    <div className="form-group">
                      <label className="form-label" htmlFor="input-tag">
                        Categoría entre corchetes
                      </label>
                      <input
                        id="input-tag"
                        type="text"
                        className="form-input"
                        value={currentSlide.tag}
                        onChange={(e) => updateCurrentSlide({ tag: e.target.value })}
                        placeholder="[Iluminación básica]"
                      />
                    </div>

                    <div className="form-group">
                      <label className="form-label" htmlFor="input-script">
                        Subtítulo manuscrito
                      </label>
                      <input
                        id="input-script"
                        type="text"
                        className="form-input"
                        value={currentSlide.scriptTitle}
                        onChange={(e) => updateCurrentSlide({ scriptTitle: e.target.value })}
                        placeholder="no necesitas mil luces"
                      />
                    </div>
                  </>
                )}

                {(currentSlide.template === 'image-tip' ||
                  currentSlide.template === 'diagram' ||
                  currentSlide.template === 'full-collage') && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="input-body">
                      Texto explicativo
                    </label>
                    <textarea
                      id="input-body"
                      className="form-textarea"
                      value={currentSlide.body}
                      onChange={(e) => updateCurrentSlide({ body: e.target.value })}
                    />
                  </div>
                )}

                {currentSlide.template === 'quote' && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="input-bullets">
                      Puntos clave (uno por línea)
                    </label>
                    <textarea
                      id="input-bullets"
                      className="form-textarea"
                      style={{ minHeight: '100px' }}
                      value={(currentSlide.bullets || []).join('\n')}
                      onChange={(e) =>
                        updateCurrentSlide({
                          bullets: e.target.value.split('\n'),
                        })
                      }
                    />
                  </div>
                )}

                {(currentSlide.template === 'image-tip' ||
                  currentSlide.template === 'diagram' ||
                  currentSlide.template === 'comparison') && (
                  <div className="form-group">
                    <label className="form-label" htmlFor="input-caption">
                      Pie / nota cursiva
                    </label>
                    <input
                      id="input-caption"
                      type="text"
                      className="form-input"
                      value={currentSlide.caption}
                      onChange={(e) => updateCurrentSlide({ caption: e.target.value })}
                    />
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label" htmlFor="input-handle">
                    Tu @usuario (marca de agua)
                  </label>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <input
                      id="input-handle"
                      type="text"
                      className="form-input"
                      value={currentSlide.handle}
                      onChange={(e) => updateCurrentSlide({ handle: e.target.value })}
                    />
                    <button
                      type="button"
                      className="btn"
                      onClick={() => applyHandleToAll(currentSlide.handle)}
                      title="Aplicar este @usuario a todos los slides"
                    >
                      Todos
                    </button>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'media' && (
              <div>
                <div
                  style={{
                    fontSize: '11.5px',
                    fontWeight: 700,
                    color: 'var(--ui-accent)',
                    background: 'var(--ui-accent-soft)',
                    padding: '6px 10px',
                    borderRadius: '8px',
                    marginBottom: '12px',
                  }}
                >
                  Editando fotos del Slide {activeIndex + 1} de {slides.length}
                </div>

                <div className="form-group">
                  <label className="form-label">
                    {currentSlide.template === 'comparison'
                      ? `Foto 1 del Slide ${activeIndex + 1} (Izquierda)`
                      : `Foto principal del Slide ${activeIndex + 1}`}
                  </label>
                  <label className="upload-box" style={{ display: 'block' }}>
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        handleImageUpload('image1', e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                    <ImagePlus size={18} style={{ marginBottom: '4px', color: 'var(--ui-accent)' }} />
                    <div style={{ fontSize: '12px', fontWeight: 600 }}>
                      {currentSlide.image1
                        ? `Cambiar foto del Slide ${activeIndex + 1}`
                        : `Subir foto para Slide ${activeIndex + 1}`}
                    </div>
                  </label>
                  {currentSlide.image1 && (
                    <button
                      type="button"
                      className="btn"
                      style={{ marginTop: '6px', width: '100%', height: '30px' }}
                      onClick={() => updateCurrentSlide({ image1: '', cutoutPrefix: undefined })}
                    >
                      <X size={13} /> Quitar foto 1
                    </button>
                  )}

                  <label className="form-label" style={{ marginTop: '10px' }}>
                    Etiqueta de foto 1
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    value={currentSlide.label1}
                    onChange={(e) => updateCurrentSlide({ label1: e.target.value })}
                    placeholder="Ej: iPhone 15"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">
                    Segunda foto del Slide {activeIndex + 1} (comparativa / moodboard)
                  </label>
                  <label className="upload-box" style={{ display: 'block' }}>
                    <input
                      type="file"
                      accept="image/*"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        handleImageUpload('image2', e.target.files?.[0]);
                        e.target.value = '';
                      }}
                    />
                    <ImagePlus size={18} style={{ marginBottom: '4px', color: 'var(--ui-accent)' }} />
                    <div style={{ fontSize: '12px', fontWeight: 600 }}>
                      {currentSlide.image2
                        ? `Cambiar foto 2 del Slide ${activeIndex + 1}`
                        : `Subir foto 2 para Slide ${activeIndex + 1}`}
                    </div>
                  </label>
                  {currentSlide.image2 && (
                    <button
                      type="button"
                      className="btn"
                      style={{ marginTop: '6px', width: '100%', height: '30px' }}
                      onClick={() => updateCurrentSlide({ image2: '' })}
                    >
                      <X size={13} /> Quitar foto 2
                    </button>
                  )}

                  <label className="form-label" style={{ marginTop: '10px' }}>
                    Etiqueta de foto 2
                  </label>
                  <input
                    type="text"
                    className="form-input"
                    value={currentSlide.label2}
                    onChange={(e) => updateCurrentSlide({ label2: e.target.value })}
                    placeholder="Ej: Sony Alpha 6400"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Stickers y Doodles SVG</label>

                  <label className="toggle-row">
                    <span>Estrellas Y2K</span>
                    <input
                      type="checkbox"
                      checked={Boolean(currentSlide.showStars)}
                      onChange={(e) => updateCurrentSlide({ showStars: e.target.checked })}
                    />
                  </label>

                  {(currentSlide.template === 'cover' || currentSlide.template === 'cta') && (
                    <label className="toggle-row">
                      <span>Cámara retro + destellos</span>
                      <input
                        type="checkbox"
                        checked={Boolean(currentSlide.showCamera)}
                        onChange={(e) => updateCurrentSlide({ showCamera: e.target.checked })}
                      />
                    </label>
                  )}

                  {currentSlide.template === 'cover' && (
                    <label className="toggle-row">
                      <span>Carpeta &ldquo;favs&rdquo;</span>
                      <input
                        type="checkbox"
                        checked={Boolean(currentSlide.showFolder)}
                        onChange={(e) => updateCurrentSlide({ showFolder: e.target.checked })}
                      />
                    </label>
                  )}

                  {theme.id === 'reel-scrapbook' && (
                    <div className="form-group" style={{ marginTop: '10px' }}>
                      <label className="form-label" htmlFor="reel-scene-bg-select">
                        Recorte / Fondo de escena
                      </label>
                      <select
                        id="reel-scene-bg-select"
                        className="form-select"
                        value={currentSlide.sceneBg || 'navy-kraft'}
                        onChange={(e) => updateCurrentSlide({ sceneBg: e.target.value })}
                      >
                        <option value="navy-kraft">Papel Kraft + Megáfono (Azul Marino)</option>
                        <option value="navy-bubble">Grilla Azul + Burbuja + Megáfono</option>
                        <option value="crimson-note">Nota con Cinta + Papel Vinotinto</option>
                        <option value="lamp-spotlight">Lámpara Colgante + Spotlight</option>
                        <option value="emerald-grid">Tapete de Corte Verde Esmeralda</option>
                        <option value="stripes">Rayas Azul Cielo &amp; Blanco</option>
                        <option value="grid-yellow">Cuadrícula Amarilla</option>
                        <option value="clouds">Cielo con Nubes</option>
                        <option value="navy-stars">Azul Marino + Estrellas Doradas</option>
                        <option value="gingham">Cuadros Gingham Pastel</option>
                      </select>
                    </div>
                  )}

                  {theme.id === 'reel-gingham' && (
                    <div className="form-group" style={{ marginTop: '10px' }}>
                      <label className="form-label" htmlFor="reel-gingham-bg-select">
                        Mundo / Fondo Gingham
                      </label>
                      <select
                        id="reel-gingham-bg-select"
                        className="form-select"
                        value={currentSlide.sceneBg || 'gingham-yellow'}
                        onChange={(e) => updateCurrentSlide({ sceneBg: e.target.value })}
                      >
                        <option value="gingham-yellow">Gingham Mantequilla</option>
                        <option value="denim">Denim + Starburst Coral</option>
                        <option value="gingham-pink">Gingham Rosa Pastel</option>
                        <option value="kraft-clipboard">Tabla Kraft + Rayas Rosa</option>
                        <option value="butter-paws">Crema + Sello NON-NEGOTIABLE</option>
                        <option value="navy-stitched">Cartulina Azul Marino Cosida</option>
                        <option value="yellow-grid">Hoja Cuadriculada Amarilla</option>
                        <option value="browser-outro">Ventana Browser Retro (Outro)</option>
                      </select>
                    </div>
                  )}

                  {theme.id === 'reel-wardrobe' && (
                    <div className="form-group" style={{ marginTop: '10px' }}>
                      <label className="form-label" htmlFor="reel-wardrobe-bg-select">
                        Estado del Clóset
                      </label>
                      <select
                        id="reel-wardrobe-bg-select"
                        className="form-select"
                        value={currentSlide.sceneBg || 'wardrobe-open'}
                        onChange={(e) => updateCurrentSlide({ sceneBg: e.target.value })}
                      >
                        <option value="wardrobe-open">Puertas Abiertas (Color)</option>
                        <option value="wardrobe-bw">Inicio B&amp;N (Tinta Negra)</option>
                        <option value="wardrobe-closed">Puertas Cerradas (Corazones)</option>
                      </select>
                    </div>
                  )}

                  {currentSlide.template === 'diagram' && (
                    <div style={{ marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label className="toggle-row">
                        <span>Mostrar diagrama</span>
                        <input
                          type="checkbox"
                          checked={currentSlide.showDiagram !== false}
                          onChange={(e) => updateCurrentSlide({ showDiagram: e.target.checked })}
                        />
                      </label>

                      <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                        <select
                          className="form-select"
                          style={{ flex: 1 }}
                          value={currentSlide.diagramType || 'flowchart'}
                          onChange={(e) => updateCurrentSlide({ diagramType: e.target.value })}
                        >
                          <option value="flowchart">Flujo (3 pasos)</option>
                          <option value="pyramid">Pirámide (3 niveles)</option>
                          <option value="venn">Diagrama Venn</option>
                          <option value="matrix">Matriz 2×2</option>
                          <option value="lighting">Esquema luz 45°</option>
                        </select>
                        <button
                          type="button"
                          className="btn btn-soft"
                          style={{ height: '36px', padding: '0 10px', fontSize: '12px', whiteSpace: 'nowrap' }}
                          onClick={() => {
                            const order = ['flowchart', 'pyramid', 'venn', 'matrix', 'lighting'];
                            const curr = currentSlide.diagramType || 'flowchart';
                            const nextType = order[(order.indexOf(curr) + 1) % order.length];
                            updateCurrentSlide({ diagramType: nextType, diagramNodes: undefined });
                            setStatusMsg(`Diagrama cambiado a ${nextType}`);
                            setTimeout(() => setStatusMsg(''), 1800);
                          }}
                        >
                          🔄 Regenerar
                        </button>
                      </div>

                      {currentSlide.diagramType !== 'lighting' && (
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '6px' }}>
                          {[0, 1, 2].map((i) => (
                            <input
                              key={i}
                              type="text"
                              className="form-input"
                              style={{ fontSize: '12px', padding: '6px 8px' }}
                              placeholder={`Nodo ${i + 1}`}
                              value={currentSlide.diagramNodes?.[i] ?? ''}
                              onChange={(e) => {
                                const nextNodes = [
                                  currentSlide.diagramNodes?.[0] ?? '',
                                  currentSlide.diagramNodes?.[1] ?? '',
                                  currentSlide.diagramNodes?.[2] ?? '',
                                ];
                                nextNodes[i] = e.target.value;
                                updateCurrentSlide({ diagramNodes: nextNodes });
                              }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'style' && (
              <div>
                <div className="form-group">
                  <label className="form-label">
                    <Sparkles size={13} style={{ marginRight: '5px', verticalAlign: '-2px' }} />
                    Paletas predefinidas
                  </label>
                  <div className="theme-swatch-grid">
                    {THEME_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        className={`theme-card ${theme.id === preset.id ? 'active' : ''}`}
                        onClick={() => {
                          setTheme(preset);
                          setStatusMsg(`Estilo "${preset.name}" aplicado`);
                          setTimeout(() => setStatusMsg(''), 2000);
                          if (viewportWidth <= 860) {
                            window.scrollTo({ top: 0, behavior: 'smooth' });
                          }
                        }}
                      >
                        <div className="swatch-dots">
                          <span className="swatch-dot" style={{ background: preset.bg }} />
                          <span className="swatch-dot" style={{ background: preset.accentBg }} />
                          <span className="swatch-dot" style={{ background: preset.accentInk }} />
                          <span className="swatch-dot" style={{ background: preset.secondary }} />
                        </div>
                        <div style={{ fontSize: '12px', fontWeight: 700 }}>{preset.name}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="form-group" style={{ marginTop: '18px' }}>
                  <label className="form-label">Colores personalizados</label>

                  <div className="color-row">
                    <span style={{ fontSize: '12.5px' }}>Fondo del slide</span>
                    <div className="color-picker-wrap">
                      <input
                        type="color"
                        value={theme.bg}
                        onChange={(e) => setTheme({ ...theme, id: 'custom', bg: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="color-row">
                    <span style={{ fontSize: '12.5px' }}>Texto principal</span>
                    <div className="color-picker-wrap">
                      <input
                        type="color"
                        value={theme.ink}
                        onChange={(e) => setTheme({ ...theme, id: 'custom', ink: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="color-row">
                    <span style={{ fontSize: '12.5px' }}>Fondo de stickers / cintas</span>
                    <div className="color-picker-wrap">
                      <input
                        type="color"
                        value={theme.accentBg}
                        onChange={(e) =>
                          setTheme({ ...theme, id: 'custom', accentBg: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div className="color-row">
                    <span style={{ fontSize: '12.5px' }}>Texto de stickers</span>
                    <div className="color-picker-wrap">
                      <input
                        type="color"
                        value={theme.accentInk}
                        onChange={(e) =>
                          setTheme({ ...theme, id: 'custom', accentInk: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'caption' && (
              <div>
                <div className="form-group">
                  <label className="form-label" htmlFor="ig-caption">
                    Descripción para Instagram
                  </label>
                  <textarea
                    id="ig-caption"
                    className="form-textarea"
                    style={{ minHeight: '150px' }}
                    value={igCaption}
                    onChange={(e) => setIgCaption(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="ig-hashtags">
                    Hashtags recomendados
                  </label>
                  <textarea
                    id="ig-hashtags"
                    className="form-textarea"
                    style={{ minHeight: '85px', color: 'var(--ui-accent)', fontWeight: 500 }}
                    value={igHashtags}
                    onChange={(e) => setIgHashtags(e.target.value)}
                  />
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%', height: '40px' }}
                  onClick={async () => {
                    const fullText = `${igCaption.trim()}\n\n${igHashtags.trim()}`.trim();
                    try {
                      await navigator.clipboard.writeText(fullText);
                      setStatusMsg('¡Descripción y hashtags copiados!');
                    } catch {
                      setStatusMsg('Selecciona y copia el texto de arriba');
                    }
                    setTimeout(() => setStatusMsg(''), 2600);
                  }}
                >
                  <Copy size={15} />
                  Copiar descripción + hashtags
                </button>
              </div>
            )}
          </div>
        </aside>
      </main>

      {/* Topic Generator Modal */}
      {showTopicModal && (
        <div className="modal-backdrop" onClick={() => setShowTopicModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Wand2 size={18} style={{ color: 'var(--ui-accent)' }} />
                <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>
                  {topicFormat === '9:16'
                    ? '🎬 Crear Reel 9:16 desde un tema'
                    : '✨ Crear carrusel 4:5 desde un tema'}
                </h2>
              </div>
              <button
                type="button"
                className="mini-icon-btn"
                onClick={() => setShowTopicModal(false)}
                aria-label="Cerrar"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={handleGenerateFromTopic}>
              <div className="form-group">
                <label className="form-label" htmlFor="topic-prompt-input">
                  {topicFormat === '9:16'
                    ? 'Dime qué tema quieres para tu Reel (6 escenas animadas)'
                    : 'Dime qué tema quieres para tu carrusel (5 slides)'}
                </label>
                <textarea
                  id="topic-prompt-input"
                  autoFocus
                  className="form-textarea"
                  style={{ minHeight: '84px' }}
                  value={topicInput}
                  onChange={(e) => setTopicInput(e.target.value)}
                  placeholder={
                    topicFormat === '9:16'
                      ? 'Ej: cómo empezó mi pasión por el maquillaje siendo bailarina...'
                      : 'Ej: cómo evitar que la base se cuartee en piel mixta...'
                  }
                />
              </div>

              <div className="topic-chips">
                {(topicFormat === '9:16'
                  ? [
                      'Mi historia en el maquillaje en 15s',
                      '3 errores de makeup que ya no hago',
                      'Un día conmigo en mi estudio',
                      'Lo que compro por "inversión de negocio"',
                    ]
                  : [
                      'Cómo evitar que la base se cuartee',
                      'Mi rutina de skin prep en 3 pasos',
                      'Rubor líquido vs en polvo',
                      '5 básicos de mi kit de makeup',
                    ]
                ).map((idea) => (
                  <button
                    key={idea}
                    type="button"
                    className="topic-chip"
                    onClick={() => setTopicInput(idea)}
                  >
                    {idea}
                  </button>
                ))}
              </div>

              <div className="form-group">
                <label className="form-label">Adjuntar tus fotos (opcional, hasta 4)</label>
                <label className="upload-box" style={{ display: 'block', padding: '10px' }}>
                  <input
                    type="file"
                    accept="image/*"
                    multiple
                    style={{ display: 'none' }}
                    onChange={(e) => handleTopicImagesUpload(e.target.files)}
                  />
                  <ImagePlus size={18} style={{ color: 'var(--ui-accent)', marginBottom: '3px' }} />
                  <div style={{ fontSize: '12px', fontWeight: 600 }}>
                    {topicImages.length > 0
                      ? `${topicImages.length} foto(s) lista(s) — toca para añadir más`
                      : 'Toca aquí para subir fotos de tu galería'}
                  </div>
                </label>

                {topicImages.length > 0 && (
                  <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                    {topicImages.map((src, idx) => (
                      <div
                        key={idx}
                        style={{
                          position: 'relative',
                          width: '54px',
                          height: '54px',
                          borderRadius: '8px',
                          overflow: 'hidden',
                          border: '1.5px solid var(--ui-border-strong)',
                        }}
                      >
                        <img
                          src={src}
                          alt={`Adjunta ${idx + 1}`}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                        <button
                          type="button"
                          onClick={() =>
                            setTopicImages((prev) => prev.filter((_, i) => i !== idx))
                          }
                          aria-label={`Quitar foto ${idx + 1}`}
                          style={{
                            position: 'absolute',
                            top: '2px',
                            right: '2px',
                            width: '18px',
                            height: '18px',
                            borderRadius: '50%',
                            border: 'none',
                            background: 'rgba(28,25,23,0.75)',
                            color: '#fff',
                            fontSize: '11px',
                            display: 'grid',
                            placeItems: 'center',
                            cursor: 'pointer',
                          }}
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="topic-style-select">
                  Estilo visual
                </label>
                <select
                  id="topic-style-select"
                  className="form-select"
                  value={topicStyle}
                  onChange={(e) => setTopicStyle(e.target.value)}
                >
                  <option value="reel-scrapbook">Reel Scrapbook 9:16 (Recortes)</option>
                  <option value="reel-gingham">Reel Gingham Sticker 9:16 (Stickers + Browser)</option>
                  <option value="reel-wardrobe">Reel Clóset Ilustrado 9:16 (Lookbook)</option>
                  <option value="figma-social">Figma Social UI (Tu favorito)</option>
                  <option value="ios-notes">Apple Notes Beauty</option>
                  <option value="preppy-stripes">Rayas Azules &amp; Chic</option>
                  <option value="folder-favorites">Carpeta Favoritos</option>
                  <option value="split-editorial">Split Editorial Crema</option>
                  <option value="ios-moodboard">iOS Selection Grid</option>
                  <option value="calendar-favs">Calendario Scrapbook</option>
                  <option value="coquette-cam">Coquette Digicam</option>
                  <option value="butter-sticker">Sticker Mantequilla</option>
                  <option value="ios-stories">iOS Stories Selection</option>
                  <option value="collage">Collage Pinterest (Recortes + Estrellita)</option>
                </select>
              </div>

              <label className="toggle-row" style={{ marginBottom: '16px' }}>
                <span>Incluir animación Stop-Motion</span>
                <input
                  type="checkbox"
                  checked={topicAnimated}
                  onChange={(e) => setTopicAnimated(e.target.checked)}
                />
              </label>

              <button
                type="submit"
                className="btn btn-primary"
                style={{ width: '100%', height: '42px', fontSize: '13.5px' }}
                disabled={!topicInput.trim()}
              >
                <Sparkles size={15} />
                {topicFormat === '9:16'
                  ? 'Generar Reel completo (6 escenas 9:16 + Copy IG)'
                  : 'Generar carrusel completo (5 slides + Copy IG)'}
              </button>
            </form>
          </div>
        </div>
      )}

      <audio ref={reelAudioRef} src={reelAudioUrl || undefined} loop style={{ display: 'none' }} />

      {/* 4-Step Reel Production Wizard (1. Guion -> 2. Storyboard -> 3. Audio -> 4. Animación) */}
      {showReelWizard && (
        <div className="modal-backdrop" onClick={() => setShowReelWizard(false)}>
          <div className="modal-card" style={{ maxWidth: '580px' }} onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Film size={18} style={{ color: 'var(--ui-accent)' }} />
                <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>
                  🎬 Estudio de Reels 9:16
                </h2>
              </div>
              <button
                type="button"
                className="mini-icon-btn"
                onClick={() => setShowReelWizard(false)}
                aria-label="Cerrar"
              >
                <X size={16} />
              </button>
            </div>

            {/* 4-step progress pills */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '6px', marginBottom: '16px' }}>
              {[
                { num: 1, label: '1. Guion' },
                { num: 2, label: '2. Tipos de Voz' },
                { num: 3, label: '3. Storyboard' },
                { num: 4, label: '4. Animación' },
              ].map((st) => {
                const active = reelStep === st.num;
                const unlocked = st.num === 1 || Boolean(reelScript);
                return (
                  <button
                    key={st.num}
                    type="button"
                    disabled={!unlocked}
                    onClick={() => unlocked && setReelStep(st.num)}
                    style={{
                      padding: '7px 6px',
                      borderRadius: '10px',
                      border: active ? '2px solid var(--ui-accent)' : '1px solid var(--ui-border)',
                      backgroundColor: active ? 'rgba(107, 45, 70, 0.1)' : '#FFFFFF',
                      color: active ? 'var(--ui-accent)' : unlocked ? '#1E1E1E' : '#A8A29E',
                      fontSize: '11.5px',
                      fontWeight: active ? 800 : 600,
                      cursor: unlocked ? 'pointer' : 'not-allowed',
                    }}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>

            {/* STEP 1: GUION */}
            {reelStep === 1 && (
              <div>
                <div className="form-group">
                  <label className="form-label" htmlFor="reel-topic-input">
                    Paso 1: ¿De qué trata tu Reel?
                  </label>
                  <textarea
                    id="reel-topic-input"
                    autoFocus
                    className="form-textarea"
                    style={{ minHeight: '80px' }}
                    value={topicInput}
                    onChange={(e) => setTopicInput(e.target.value)}
                    placeholder="Ej: Esta es Alejandra Gómez, arquitecta que ama el maquillaje..."
                  />
                </div>

                <div className="topic-chips">
                  {[
                    'Esta es Alejandra Gómez, arquitecta que ama el maquillaje',
                    '3 errores de makeup que ya no hago',
                    'Un día conmigo en mi estudio',
                    'Lo que compro por "inversión de negocio"',
                  ].map((idea) => (
                    <button
                      key={idea}
                      type="button"
                      className="topic-chip"
                      onClick={() => setTopicInput(idea)}
                    >
                      {idea}
                    </button>
                  ))}
                </div>

                <div className="form-group">
                  <label className="form-label">Tus fotos para los recortes (opcional, hasta 4)</label>
                  <label className="upload-box" style={{ display: 'block', padding: '10px' }}>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ display: 'none' }}
                      onChange={(e) => handleTopicImagesUpload(e.target.files)}
                    />
                    <ImagePlus size={18} style={{ color: 'var(--ui-accent)', marginBottom: '3px' }} />
                    <div style={{ fontSize: '12px', fontWeight: 600 }}>
                      {topicImages.length > 0
                        ? `${topicImages.length} foto(s) lista(s)`
                        : 'Toca aquí para subir fotos (o usa tus recortes guardados)'}
                    </div>
                  </label>
                </div>

                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%', height: '42px', fontSize: '13.5px' }}
                  disabled={!topicInput.trim()}
                  onClick={() => {
                    const script = generateReelScript({
                      topic: topicInput,
                      handle: currentSlide?.handle || '@alejita_makeup',
                    });
                    setReelScript(script);
                    setReelStep(2);
                  }}
                >
                  <Sparkles size={15} />
                  1. Generar Guion →
                </button>
              </div>
            )}

            {/* STEP 2: TIPOS DE VOZ & AUDIO */}
            {reelStep === 2 && reelScript && (
              <div>
                <p style={{ margin: '0 0 10px', fontSize: '12.5px', color: 'var(--ui-text-muted)' }}>
                  Paso 2: Escucha los tipos de voz leyendo tu guion y elige tu favorita:
                </p>

                <div className="form-group" style={{ marginBottom: '12px' }}>
                  <label className="form-label" htmlFor="reel-script-edit">
                    Guion generado (puedes editarlo aquí)
                  </label>
                  <textarea
                    id="reel-script-edit"
                    className="form-textarea"
                    style={{ minHeight: '86px', fontSize: '12.5px', lineHeight: 1.45 }}
                    value={reelScript.voiceoverFull}
                    onChange={(e) =>
                      setReelScript({
                        ...reelScript,
                        voiceoverFull: e.target.value,
                      })
                    }
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
                  {[
                    { id: 'sweet', name: '🌸 Dulce / Natural', pitch: 1.15, rate: 1.02, voiceIdx: 0 },
                    { id: 'energetic', name: '⚡ Enérgica / TikTok', pitch: 1.25, rate: 1.18, voiceIdx: 1 },
                    { id: 'editorial', name: '🎙️ Editorial / Calmada', pitch: 0.94, rate: 0.92, voiceIdx: 2 },
                    { id: 'dynamic', name: '✨ Juvenil / Dinámica', pitch: 1.34, rate: 1.10, voiceIdx: 3 },
                  ].map((vp) => {
                    const selected = reelVoicePreset === vp.id;
                    return (
                      <div
                        key={vp.id}
                        style={{
                          border: selected ? '2px solid var(--ui-accent)' : '1px solid var(--ui-border)',
                          borderRadius: '12px',
                          padding: '8px 10px',
                          backgroundColor: selected ? 'rgba(107, 45, 70, 0.08)' : '#FFFFFF',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                        }}
                      >
                        <div style={{ fontSize: '12px', fontWeight: 700 }}>{vp.name}</div>
                        <button
                          type="button"
                          className="btn btn-soft"
                          style={{ height: '30px', fontSize: '11.5px', padding: '0 8px' }}
                          onClick={() => {
                            setReelVoicePreset(vp.id);
                            if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
                              setStatusMsg('Tu navegador no soporta voz automática; graba tu voz o sube un .mp3');
                              setTimeout(() => setStatusMsg(''), 2800);
                              return;
                            }
                            const synth = window.speechSynthesis;
                            if (synth.speaking || synth.pending) {
                              synth.cancel();
                            }
                            const allVoices = synth.getVoices() || [];
                            const esVoices = allVoices.filter((v) =>
                              (v.lang || '').toLowerCase().startsWith('es')
                            );
                            const chosenVoice =
                              esVoices[vp.voiceIdx % Math.max(1, esVoices.length)] ||
                              allVoices[0] ||
                              null;
                            const utter = new SpeechSynthesisUtterance(
                              reelScript.voiceoverFull || 'Hola, soy Alejandra Gómez.'
                            );
                            if (chosenVoice) {
                              utter.voice = chosenVoice;
                              utter.lang = chosenVoice.lang;
                            } else {
                              utter.lang = 'es-ES';
                            }
                            utter.pitch = vp.pitch;
                            utter.rate = vp.rate;
                            utter.volume = 1;
                            utter.onstart = () => setStatusMsg(`🔊 Reproduciendo: ${vp.name}`);
                            utter.onend = () => setStatusMsg('');
                            utter.onerror = () => {
                              setStatusMsg('Si no suena, usa "Grabar mi voz" o sube un .mp3 abajo');
                              setTimeout(() => setStatusMsg(''), 3000);
                            };
                            window.__reelUtterance = utter;
                            synth.resume();
                            // Synchronous call inside user gesture for iOS Safari / Android Chrome
                            synth.speak(utter);
                          }}
                        >
                          🔊 Escuchar esta voz
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', gap: '8px' }}>
                  <button
                    type="button"
                    className="btn"
                    style={{ fontSize: '12px', height: '32px' }}
                    onClick={() => window.speechSynthesis?.cancel()}
                  >
                    ⏹ Detener
                  </button>
                  <button
                    type="button"
                    className={`btn ${isRecordingVoice ? 'btn-primary' : 'btn-soft'}`}
                    style={{ fontSize: '12px', height: '32px' }}
                    onClick={async () => {
                      if (isRecordingVoice && mediaRecorderRef.current) {
                        mediaRecorderRef.current.stop();
                        setIsRecordingVoice(false);
                        return;
                      }
                      try {
                        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                        const rec = new MediaRecorder(stream);
                        const chunks = [];
                        rec.ondataavailable = (e) => {
                          if (e.data && e.data.size > 0) chunks.push(e.data);
                        };
                        rec.onstop = () => {
                          stream.getTracks().forEach((t) => t.stop());
                          const blob = new Blob(chunks, { type: rec.mimeType || 'audio/webm' });
                          if (reelAudioUrl) URL.revokeObjectURL(reelAudioUrl);
                          const url = URL.createObjectURL(blob);
                          setReelAudioUrl(url);
                          setReelAudioName('Mi voz grabada 🎙️');
                          setStatusMsg('🎙️ Voz grabada y lista para el Reel');
                          setTimeout(() => setStatusMsg(''), 2400);
                        };
                        mediaRecorderRef.current = rec;
                        rec.start();
                        setIsRecordingVoice(true);
                      } catch {
                        setStatusMsg('Permite el micrófono o sube un archivo .mp3');
                        setTimeout(() => setStatusMsg(''), 2600);
                      }
                    }}
                  >
                    {isRecordingVoice ? '⏹ Guardar grabación' : '🎙️ Grabar mi voz'}
                  </button>
                  <label className="btn" style={{ fontSize: '12px', height: '32px', cursor: 'pointer', flex: 1 }}>
                    <input
                      type="file"
                      accept="audio/*"
                      style={{ display: 'none' }}
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        if (reelAudioUrl) URL.revokeObjectURL(reelAudioUrl);
                        setReelAudioUrl(URL.createObjectURL(file));
                        setReelAudioName(file.name);
                      }}
                    />
                    {reelAudioName ? `🎧 ${reelAudioName}` : '🎵 Subir .mp3'}
                  </label>
                </div>

                {reelAudioUrl && (
                  <div style={{ marginBottom: '12px' }}>
                    <audio controls src={reelAudioUrl} style={{ width: '100%', height: '36px' }} />
                  </div>
                )}

                <div className="form-group">
                  <label className="form-label">⚡ Ritmo de cortes</label>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '8px' }}>
                    {[
                      { ms: 900, label: 'Rápido (0.9s)' },
                      { ms: 1100, label: 'Reel (1.1s)' },
                      { ms: 1500, label: 'Editorial (1.5s)' },
                    ].map((p) => (
                      <button
                        key={p.ms}
                        type="button"
                        className={`btn ${reelPaceMs === p.ms ? 'btn-primary' : ''}`}
                        style={{ height: '34px', fontSize: '11.5px' }}
                        onClick={() => setReelPaceMs(p.ms)}
                      >
                        {p.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="button" className="btn" onClick={() => setReelStep(1)}>
                    ← Guion
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ flex: 1, height: '40px' }}
                    onClick={() => setReelStep(3)}
                  >
                    2. Ir a Storyboard →
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: STORYBOARD VISUAL EN IMÁGENES */}
            {reelStep === 3 && reelScript && (() => {
              const sbTheme =
                THEME_PRESETS.find((t) => t.id === topicStyle) ||
                THEME_PRESETS.find((t) => t.id === 'reel-scrapbook') ||
                THEME_PRESETS[0];
              const bodyOptions = [
                { val: './images/reel/body-sit-beige.png', label: 'Sentada beige + jeans' },
                { val: './images/reel/body-stand-blue.png', label: 'Camisa azul + jean negro' },
                { val: './images/reel/body-jump-blue.png', label: 'Saltando camisa azul' },
                { val: './images/reel/body-stand-beige.png', label: 'De pie camiseta beige' },
                { val: './images/reel/body-sit-stripes.png', label: 'Sentada rayas azules' },
                { val: './images/reel/body-jump-stripes.png', label: 'Saltando rayas azules' },
                { val: './images/reel/body-stand-beige-front.png', label: 'Frente camiseta beige' },
                { val: './images/reel/body-stand-stripes-front.png', label: 'Frente rayas azules' },
                { val: './images/reel/body-stand-blue-front.png', label: 'Frente camisa azul' },
                { val: './images/reel/body-stand-beige-heels.png', label: 'Beige + tacones' },
              ];
              const headOptions = [
                { val: './images/reel/head-smile-big.png', label: 'Sonrisa grande' },
                { val: './images/reel/head-smirk-1.png', label: 'Mirada pícara' },
                { val: './images/reel/head-laugh.png', label: 'Risa feliz' },
                { val: './images/reel/head-calm.png', label: 'Sonrisa suave' },
                { val: './images/reel/head-sideeye.png', label: 'Side-eye' },
                { val: './images/reel/head-grin.png', label: 'Sonrisa traviesa' },
                { val: './images/reel/head-smile-soft.png', label: 'Tierna' },
                { val: './images/reel/head-look-down.png', label: 'Mirando abajo' },
                { val: './images/reel/head-smirk-2.png', label: 'Cómplice' },
                { val: './images/reel/head-sweet.png', label: 'Dulce' },
              ];

              return (
                <div>
                  <p style={{ margin: '0 0 10px', fontSize: '12px', color: 'var(--ui-text-muted)' }}>
                    Paso 3: Storyboard visual — edita cada escena y mira su imagen al instante:
                  </p>
                  <div style={{ maxHeight: '48vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '12px', paddingRight: '4px', marginBottom: '14px' }}>
                    {reelScript.scenes.map((sc, idx) => {
                      const previewSlide = {
                        id: sc.id,
                        template: sc.template || 'cover',
                        animated: true,
                        sceneBg: sc.sceneBg || 'stripes',
                        headline: sc.headline,
                        scriptTitle: sc.scriptTitle,
                        tag: sc.label,
                        pillLabel: sc.pillLabel,
                        body: sc.body || sc.voiceover,
                        bullets: sc.bullets || [],
                        handle: currentSlide?.handle || '@alejita_makeup',
                        reelBody: sc.reelBody || bodyOptions[idx % bodyOptions.length].val,
                        reelHead: sc.reelHead || headOptions[idx % headOptions.length].val,
                        image1: topicImages[idx % Math.max(1, topicImages.length)] || './images/alejita-2.jpg',
                      };
                      const updateScene = (patch) => {
                        const nextScenes = reelScript.scenes.map((item, i) =>
                          i === idx ? { ...item, ...patch } : item
                        );
                        setReelScript({
                          ...reelScript,
                          scenes: nextScenes,
                          voiceoverFull: nextScenes.map((x) => x.voiceover).join(' '),
                        });
                      };

                      return (
                        <div
                          key={sc.id}
                          style={{
                            border: '1px solid var(--ui-border)',
                            borderRadius: '14px',
                            padding: '10px',
                            backgroundColor: '#FAF8F6',
                            display: 'flex',
                            gap: '10px',
                            alignItems: 'flex-start',
                          }}
                        >
                          {/* Live Mini Visual Storyboard Frame */}
                          <div style={{ flexShrink: 0, borderRadius: '10px', overflow: 'hidden', border: '1.5px solid var(--ui-border-strong)', boxShadow: '0 4px 12px rgba(0,0,0,0.08)' }}>
                            <SlideCanvas
                              slide={previewSlide}
                              theme={sbTheme}
                              scale={0.22}
                              aspect="9:16"
                            />
                          </div>

                          {/* Editable Scene Controls */}
                          <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <span style={{ fontSize: '11px', fontWeight: 800, color: 'var(--ui-accent)' }}>
                                {sc.label}
                              </span>
                            </div>
                            <select
                              className="form-select"
                              style={{ fontSize: '11.5px', padding: '4px 6px' }}
                              value={sc.sceneBg}
                              onChange={(e) => updateScene({ sceneBg: e.target.value })}
                            >
                              <option value="stripes">Fondo: Rayas Azul &amp; Blanco</option>
                              <option value="navy-kraft">Fondo: Papel Kraft + Megáfono</option>
                              <option value="navy-bubble">Fondo: Grilla Azul + Burbuja</option>
                              <option value="crimson-note">Fondo: Nota + Vinotinto</option>
                              <option value="lamp-spotlight">Fondo: Lámpara Spotlight</option>
                              <option value="emerald-grid">Fondo: Tapete Esmeralda</option>
                              <option value="navy-stars">Fondo: Marino + Estrellas</option>
                              <option value="gingham">Fondo: Gingham Pastel</option>
                            </select>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px' }}>
                              <select
                                className="form-select"
                                style={{ fontSize: '11px', padding: '4px 5px' }}
                                value={previewSlide.reelBody}
                                onChange={(e) => updateScene({ reelBody: e.target.value })}
                              >
                                {bodyOptions.map((o) => (
                                  <option key={o.val} value={o.val}>{o.label}</option>
                                ))}
                              </select>
                              <select
                                className="form-select"
                                style={{ fontSize: '11px', padding: '4px 5px' }}
                                value={previewSlide.reelHead}
                                onChange={(e) => updateScene({ reelHead: e.target.value })}
                              >
                                {headOptions.map((o) => (
                                  <option key={o.val} value={o.val}>{o.label}</option>
                                ))}
                              </select>
                            </div>
                            <input
                              type="text"
                              className="form-input"
                              style={{ fontSize: '12px', padding: '5px 7px', fontWeight: 700 }}
                              value={sc.headline}
                              placeholder="Titular"
                              onChange={(e) => updateScene({ headline: e.target.value })}
                            />
                            <input
                              type="text"
                              className="form-input"
                              style={{ fontSize: '11.5px', padding: '5px 7px' }}
                              value={sc.scriptTitle || ''}
                              placeholder="Palabra destacada (script)"
                              onChange={(e) => updateScene({ scriptTitle: e.target.value })}
                            />
                            <input
                              type="text"
                              className="form-input"
                              style={{ fontSize: '11px', padding: '4px 7px' }}
                              value={sc.voiceover}
                              placeholder="Voz en off"
                              onChange={(e) => updateScene({ voiceover: e.target.value })}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button type="button" className="btn" onClick={() => setReelStep(2)}>
                      ← Tipos de Voz
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      style={{ flex: 1, height: '40px' }}
                      onClick={() => setReelStep(4)}
                    >
                      3. Ir a Animación →
                    </button>
                  </div>
                </div>
              );
            })()}

            {/* STEP 4: ANIMACIÓN */}
            {reelStep === 4 && reelScript && (
              <div>
                <p style={{ margin: '0 0 12px', fontSize: '12.5px', color: 'var(--ui-text-muted)' }}>
                  Paso 4: Elige el acabado visual y genera la animación final de tu Reel 9:16:
                </p>

                <div className="form-group">
                  <label className="form-label" htmlFor="reel-style-select">
                    Estilo visual del Reel
                  </label>
                  <select
                    id="reel-style-select"
                    className="form-select"
                    value={topicStyle}
                    onChange={(e) => setTopicStyle(e.target.value)}
                  >
                    <option value="reel-scrapbook">Reel Scrapbook 9:16 (Recortes)</option>
                    <option value="reel-gingham">Reel Gingham Sticker 9:16 (Stickers + Browser)</option>
                    <option value="reel-wardrobe">Reel Clóset Ilustrado 9:16 (Lookbook)</option>
                    <option value="figma-social">Figma Social UI</option>
                    <option value="ios-notes">Apple Notes Beauty</option>
                    <option value="butter-sticker">Sticker Mantequilla</option>
                    <option value="ios-stories">iOS Stories Selection</option>
                    <option value="coquette-cam">Coquette Digicam</option>
                    <option value="calendar-favs">Calendario Scrapbook</option>
                  </select>
                </div>

                <label className="toggle-row" style={{ marginBottom: '16px' }}>
                  <span>Animación Stop-Motion entre escenas</span>
                  <input
                    type="checkbox"
                    checked={topicAnimated}
                    onChange={(e) => setTopicAnimated(e.target.checked)}
                  />
                </label>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <button type="button" className="btn" style={{ flexShrink: 0 }} onClick={() => setReelStep(3)}>
                    ← Storyboard
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    style={{ flex: 1, minWidth: 0, minHeight: '42px', fontSize: '12.5px', whiteSpace: 'normal', lineHeight: 1.15, padding: '6px 10px' }}
                    onClick={() => {
                      const pack = buildReelFromStoryboard({
                        script: reelScript,
                        styleId: topicStyle,
                        handle: currentSlide?.handle || '@alejita_makeup',
                        images: topicImages,
                        animated: topicAnimated,
                        sceneDurationMs: reelPaceMs,
                      });
                      setCustomPacks((prev) => [pack, ...prev]);
                      setActivePackId(pack.id);
                      setSlides(pack.slides);
                      setTheme(pack.theme);
                      setAspect('9:16');
                      setIgCaption(pack.igCaption);
                      setIgHashtags(pack.igHashtags);
                      setActiveIndex(0);
                      setSelectedEl(null);
                      setShowReelWizard(false);
                      setIsPlayingReel(false);
                      setStatusMsg('🎬 Reel generado — presiona Play ▶ para reproducir');
                      setTimeout(() => setStatusMsg(''), 3200);
                    }}
                  >
                    <Sparkles size={14} style={{ flexShrink: 0 }} />
                    4. Generar Animación ✨
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Redesign Modal */}
      {showRedesignModal && (
        <div className="modal-backdrop" onClick={() => setShowRedesignModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Palette size={18} style={{ color: 'var(--ui-accent)' }} />
                <h2 style={{ margin: 0, fontSize: '16px', fontWeight: 800 }}>
                  Rediseñar este carrusel
                </h2>
              </div>
              <button
                type="button"
                className="mini-icon-btn"
                onClick={() => setShowRedesignModal(false)}
                aria-label="Cerrar"
              >
                <X size={16} />
              </button>
            </div>

            <p style={{ margin: '0 0 14px', fontSize: '12.5px', color: 'var(--ui-text-muted)' }}>
              Conserva todos tus textos y fotos actuales, y cámbiale el diseño completo al instante:
            </p>

            <button
              type="button"
              className="btn btn-soft"
              style={{ width: '100%', height: '38px', marginBottom: '12px' }}
              onClick={() => {
                const others = THEME_PRESETS.filter((p) => p.id !== theme.id);
                const pick = others[Math.floor(Math.random() * others.length)] || THEME_PRESETS[0];
                handleRedesignCarousel(pick);
              }}
            >
              <Sparkles size={15} />
              Sorpréndeme (Estilo aleatorio)
            </button>

            <div className="theme-swatch-grid" style={{ maxHeight: '300px', overflowY: 'auto', paddingRight: '2px' }}>
              {THEME_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  className={`theme-card ${theme.id === preset.id ? 'active' : ''}`}
                  onClick={() => handleRedesignCarousel(preset)}
                >
                  <div className="swatch-dots">
                    <span className="swatch-dot" style={{ background: preset.bg }} />
                    <span className="swatch-dot" style={{ background: preset.accentBg }} />
                    <span className="swatch-dot" style={{ background: preset.accentInk }} />
                    <span className="swatch-dot" style={{ background: preset.secondary }} />
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 700 }}>{preset.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Floating Toast */}
      {statusMsg && <div className="studio-toast">{statusMsg}</div>}

      {/* Offscreen 1:1 Export Stage (540x675 or 540x960 -> exported at 2x/3x) */}
      <div className="export-stage-hidden" aria-hidden="true">
        {slides.map((s, idx) => (
          <React.Fragment key={`export-${s.id}`}>
            <SlideCanvas
              slide={s}
              theme={theme}
              scale={1}
              aspect={aspect}
              animFrame={0}
              slideRef={(el) => {
                exportRefs.current[idx] = el;
              }}
            />
            <SlideCanvas
              slide={s}
              theme={theme}
              scale={1}
              aspect={aspect}
              animFrame={1}
              slideRef={(el) => {
                exportRefsB.current[idx] = el;
              }}
            />
          </React.Fragment>
        ))}
        <SlideCanvas
          key="export-anim-a"
          slide={currentSlide}
          theme={theme}
          scale={1}
          aspect={aspect}
          animFrame={0}
          slideRef={animRefA}
        />
        <SlideCanvas
          key="export-anim-b"
          slide={currentSlide}
          theme={theme}
          scale={1}
          aspect={aspect}
          animFrame={1}
          slideRef={animRefB}
        />
      </div>
    </div>
  );
}
