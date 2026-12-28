import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  Copy,
  Download,
  FolderArchive,
  ImagePlus,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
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
import { exportAllSlidesZip, exportSingleSlidePng } from './utils/exportSlides';

const STORAGE_KEY = 'carousel_studio_v6';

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
  const [activePackId, setActivePackId] = useState(saved?.activePackId || CAROUSEL_PACKS[0].id);
  const [slides, setSlides] = useState(saved?.slides || DEFAULT_CAROUSEL);
  const [theme, setTheme] = useState(saved?.theme || THEME_PRESETS[0]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('content');
  const [previewScale, setPreviewScale] = useState(0.76);
  const [viewportWidth, setViewportWidth] = useState(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  );
  const [exporting, setExporting] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  const exportRefs = useRef([]);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const effectiveScale =
    viewportWidth <= 600
      ? Math.min(previewScale, Math.max(0.45, (viewportWidth - 28) / 540))
      : previewScale;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ activePackId, slides, theme }));
    } catch {
      // Ignore quota errors on large base64 images
    }
  }, [activePackId, slides, theme]);

  const handleSelectPack = (packId) => {
    const pack = CAROUSEL_PACKS.find((p) => p.id === packId);
    if (!pack) return;
    setActivePackId(pack.id);
    setSlides(pack.slides);
    setActiveIndex(0);
    setStatusMsg(`Carrusel "${pack.name}" cargado`);
    setTimeout(() => setStatusMsg(''), 2200);
  };

  const currentSlide = slides[activeIndex] || slides[0];

  const updateCurrentSlide = (patch) => {
    setSlides((prev) =>
      prev.map((s, idx) => (idx === activeIndex ? { ...s, ...patch } : s))
    );
  };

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
      updateCurrentSlide({ [field]: e.target.result });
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
      setStatusMsg('Exportando slide PNG...');
      const node = exportRefs.current[activeIndex];
      await exportSingleSlidePng(node, `carrusel-slide-${activeIndex + 1}.png`);
      setStatusMsg('Slide descargado (1080×1350px)');
    } catch (err) {
      setStatusMsg(err.message || 'Error al exportar');
    } finally {
      setExporting(false);
      setTimeout(() => setStatusMsg(''), 2800);
    }
  };

  const handleExportAll = async () => {
    try {
      setExporting(true);
      setStatusMsg('Generando ZIP con todos los slides...');
      const nodes = slides.map((_, idx) => exportRefs.current[idx]);
      await exportAllSlidesZip(nodes, 'carrusel-instagram');
      setStatusMsg(`${slides.length} slides exportados en ZIP`);
    } catch (err) {
      setStatusMsg(err.message || 'Error al exportar ZIP');
    } finally {
      setExporting(false);
      setTimeout(() => setStatusMsg(''), 3000);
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
            <p className="brand-sub">Creador de carruseles 4:5 para Instagram</p>
          </div>
        </div>

        <div className="topbar-actions">
          {statusMsg && (
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: 'var(--ui-accent)',
                background: 'var(--ui-accent-soft)',
                padding: '6px 12px',
                borderRadius: '999px',
              }}
            >
              {statusMsg}
            </span>
          )}
          <select
            aria-label="Seleccionar carrusel listo"
            className="btn"
            value={activePackId}
            onChange={(e) => handleSelectPack(e.target.value)}
            style={{ paddingRight: '10px' }}
          >
            {CAROUSEL_PACKS.map((pack) => (
              <option key={pack.id} value={pack.id}>
                Carrusel: {pack.name}
              </option>
            ))}
          </select>
          <button
            type="button"
            className="btn"
            onClick={handleResetTemplate}
            title="Volver a la plantilla original"
          >
            <RotateCcw size={15} />
            Restablecer
          </button>
          <button
            type="button"
            className="btn btn-soft"
            onClick={handleExportCurrent}
            disabled={exporting}
          >
            <Download size={15} />
            Exportar Slide
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={handleExportAll}
            disabled={exporting}
          >
            <FolderArchive size={15} />
            Descargar ZIP ({slides.length})
          </button>
        </div>
      </header>

      {/* Main 3-Column Studio */}
      <main className="studio-workspace">
        {/* Left: Slides List */}
        <aside className="panel-left">
          <div className="panel-header">
            <h2 className="panel-title">Slides ({slides.length})</h2>
            <button type="button" className="btn btn-soft" style={{ height: '30px', padding: '0 10px' }} onClick={handleAddSlide}>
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
                          <ArrowUp size={13} />
                        </button>
                        <button
                          type="button"
                          className="mini-icon-btn"
                          title="Bajar"
                          disabled={idx === slides.length - 1}
                          onClick={() => handleMoveSlide(idx, 1)}
                        >
                          <ArrowDown size={13} />
                        </button>
                        <button
                          type="button"
                          className="mini-icon-btn"
                          title="Duplicar"
                          onClick={() => handleDuplicateSlide(idx)}
                        >
                          <Copy size={13} />
                        </button>
                        <button
                          type="button"
                          className="mini-icon-btn"
                          title="Eliminar"
                          disabled={slides.length <= 1}
                          onClick={() => handleDeleteSlide(idx)}
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    <div className="slide-thumb-preview">{getSlideSummary(s)}</div>
                    <div className="slide-thumb-meta">{tpl?.label || s.template}</div>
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
              <option value={0.62}>Zoom 62%</option>
              <option value={0.76}>Zoom 76%</option>
              <option value={0.9}>Zoom 90%</option>
            </select>
          </div>

          <div className="canvas-frame-wrapper">
            <SlideCanvas slide={currentSlide} theme={theme} scale={effectiveScale} />
          </div>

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
              Fotos y Stickers
            </button>
            <button
              type="button"
              className={`tab-btn ${activeTab === 'style' ? 'active' : ''}`}
              onClick={() => setActiveTab('style')}
            >
              Estilo
            </button>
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
                  currentSlide.template === 'diagram') && (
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
                {(currentSlide.template === 'image-tip' ||
                  currentSlide.template === 'comparison') && (
                  <div className="form-group">
                    <label className="form-label">
                      {currentSlide.template === 'comparison' ? 'Foto 1 (Izquierda)' : 'Imagen del slide'}
                    </label>
                    <label className="upload-box" style={{ display: 'block' }}>
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => handleImageUpload('image1', e.target.files?.[0])}
                      />
                      <ImagePlus size={18} style={{ marginBottom: '4px', color: 'var(--ui-accent)' }} />
                      <div style={{ fontSize: '12px', fontWeight: 600 }}>
                        {currentSlide.image1 ? 'Cambiar imagen 1' : 'Subir imagen 1'}
                      </div>
                    </label>
                    {currentSlide.image1 && (
                      <button
                        type="button"
                        className="btn"
                        style={{ marginTop: '6px', width: '100%', height: '30px' }}
                        onClick={() => updateCurrentSlide({ image1: '' })}
                      >
                        <X size={13} /> Quitar imagen 1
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
                )}

                {currentSlide.template === 'comparison' && (
                  <div className="form-group">
                    <label className="form-label">Foto 2 (Derecha)</label>
                    <label className="upload-box" style={{ display: 'block' }}>
                      <input
                        type="file"
                        accept="image/*"
                        style={{ display: 'none' }}
                        onChange={(e) => handleImageUpload('image2', e.target.files?.[0])}
                      />
                      <ImagePlus size={18} style={{ marginBottom: '4px', color: 'var(--ui-accent)' }} />
                      <div style={{ fontSize: '12px', fontWeight: 600 }}>
                        {currentSlide.image2 ? 'Cambiar imagen 2' : 'Subir imagen 2'}
                      </div>
                    </label>
                    {currentSlide.image2 && (
                      <button
                        type="button"
                        className="btn"
                        style={{ marginTop: '6px', width: '100%', height: '30px' }}
                        onClick={() => updateCurrentSlide({ image2: '' })}
                      >
                        <X size={13} /> Quitar imagen 2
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
                )}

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

                  {currentSlide.template === 'diagram' && (
                    <label className="toggle-row">
                      <span>Esquema de luz 45°</span>
                      <input
                        type="checkbox"
                        checked={currentSlide.showDiagram !== false}
                        onChange={(e) => updateCurrentSlide({ showDiagram: e.target.checked })}
                      />
                    </label>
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
                        onClick={() => setTheme(preset)}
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
          </div>
        </aside>
      </main>

      {/* Offscreen 1:1 Export Stage (540x675 -> exported at 2x = 1080x1350) */}
      <div className="export-stage-hidden" aria-hidden="true">
        {slides.map((s, idx) => (
          <SlideCanvas
            key={`export-${s.id}`}
            slide={s}
            theme={theme}
            scale={1}
            slideRef={(el) => {
              exportRefs.current[idx] = el;
            }}
          />
        ))}
      </div>
    </div>
  );
}
