import React, { useRef, useState } from 'react';
import {
  PinkStarDoodle,
  FavsFolderSticker,
  RetroCameraSticker,
  LightingDiagramSVG,
  WebPortfolioBrowserIllustration,
  BoringPdfIllustration,
  InteractiveWebMobileIllustration,
  StarburstBackdrop,
  SkyBlueBubble,
  ReceiptDoodle,
} from './Stickers';
import { renderThemeSpecificSlide } from './ThemeLayouts';

function CanvaBox({
  elementKey,
  slide,
  scale = 1,
  editable = false,
  selectedEl = null,
  onSelectEl,
  onUpdateSlide,
  onDuplicateEl,
  onDeleteEl,
  style = {},
  children,
}) {
  if (slide.hiddenElements?.[elementKey]) {
    return null;
  }

  const pos = slide.positions?.[elementKey] || { x: 0, y: 0 };
  const tr = slide.transforms?.[elementKey] || {};
  const elScale = tr.scale ?? 1;
  const elRotate = tr.rotate ?? 0;
  const elZ = tr.zIndex;
  const elStyle = slide.elementStyles?.[elementKey] || {};
  const customEl = (slide.customElements || []).find((item) => item.id === elementKey);
  const elAnim = elStyle.animation || customEl?.animation || '';
  const dragRef = useRef(null);
  const boxRef = useRef(null);

  const handlePointerDown = (e) => {
    if (!editable) return;
    if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
    if (e.target.closest('[data-canva-control]')) return;
    e.stopPropagation();
    if (onSelectEl && selectedEl !== elementKey) {
      onSelectEl(elementKey);
    }
    const startX = e.clientX;
    const startY = e.clientY;
    const origX = pos.x;
    const origY = pos.y;
    let moved = false;

    dragRef.current = true;

    const onMove = (ev) => {
      const dx = (ev.clientX - startX) / scale;
      const dy = (ev.clientY - startY) / scale;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved = true;
      if (moved && onUpdateSlide) {
        onUpdateSlide({
          positions: {
            ...(slide.positions || {}),
            [elementKey]: { x: Math.round(origX + dx), y: Math.round(origY + dy) },
          },
        });
      }
    };

    const onUp = () => {
      dragRef.current = false;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      if (onSelectEl) {
        onSelectEl(elementKey);
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleResizeDown = (e, corner) => {
    if (!editable || !onUpdateSlide) return;
    e.stopPropagation();
    e.preventDefault();
    const startX = e.clientX;
    const startY = e.clientY;
    const startScale = elScale;
    const dirX = corner.includes('e') ? 1 : -1;
    const dirY = corner.includes('s') ? 1 : -1;

    const onMove = (ev) => {
      const dx = ((ev.clientX - startX) / scale) * dirX;
      const dy = ((ev.clientY - startY) / scale) * dirY;
      const delta = (dx + dy) / 220;
      const nextScale = Math.max(0.35, Math.min(2.6, Number((startScale + delta).toFixed(2))));
      onUpdateSlide({
        transforms: {
          ...(slide.transforms || {}),
          [elementKey]: { ...tr, scale: nextScale },
        },
      });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const handleRotateDown = (e) => {
    if (!editable || !onUpdateSlide || !boxRef.current) return;
    e.stopPropagation();
    e.preventDefault();
    const rect = boxRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    const onMove = (ev) => {
      const rad = Math.atan2(ev.clientY - cy, ev.clientX - cx);
      const deg = Math.round((rad * 180) / Math.PI - 90);
      onUpdateSlide({
        transforms: {
          ...(slide.transforms || {}),
          [elementKey]: { ...tr, rotate: deg },
        },
      });
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  const isSelected = editable && selectedEl === elementKey;

  const cornerHandleStyle = (posStyle) => ({
    position: 'absolute',
    width: '12px',
    height: '12px',
    borderRadius: '50%',
    backgroundColor: '#FFFFFF',
    border: '2px solid #7C3AED',
    boxShadow: '0 1px 4px rgba(0,0,0,0.25)',
    zIndex: 40,
    ...posStyle,
  });

  return (
    <div
      ref={boxRef}
      className={editable ? `canva-editable ${isSelected ? 'selected' : ''}` : undefined}
      onPointerDown={handlePointerDown}
      onClick={(e) => {
        if (editable) e.stopPropagation();
      }}
      style={{
        ...style,
        ...(elStyle.color ? { color: elStyle.color } : {}),
        ...(elStyle.textAlign ? { textAlign: elStyle.textAlign } : {}),
        ...(elStyle.opacity !== undefined ? { opacity: elStyle.opacity } : {}),
        ...(elZ !== undefined ? { zIndex: elZ } : {}),
        transform: `translate(${pos.x}px, ${pos.y}px) scale(${elScale}) rotate(${elRotate}deg) ${style.transform || ''}`.trim(),
        touchAction: editable ? 'none' : undefined,
      }}
    >
      {elAnim ? (
        <div key={elAnim} className={`el-anim-${elAnim}`} style={{ width: '100%', height: '100%' }}>
          {children}
        </div>
      ) : (
        children
      )}
      {isSelected && (
        <>
          {/* 4 Canva corner resize handles */}
          <div
            data-canva-control="resize"
            title="Arrastra para cambiar tamaño"
            onPointerDown={(e) => handleResizeDown(e, 'nw')}
            style={cornerHandleStyle({ top: '-7px', left: '-7px', cursor: 'nwse-resize' })}
          />
          <div
            data-canva-control="resize"
            title="Arrastra para cambiar tamaño"
            onPointerDown={(e) => handleResizeDown(e, 'ne')}
            style={cornerHandleStyle({ top: '-7px', right: '-7px', cursor: 'nesw-resize' })}
          />
          <div
            data-canva-control="resize"
            title="Arrastra para cambiar tamaño"
            onPointerDown={(e) => handleResizeDown(e, 'sw')}
            style={cornerHandleStyle({ bottom: '-7px', left: '-7px', cursor: 'nesw-resize' })}
          />
          <div
            data-canva-control="resize"
            title="Arrastra para cambiar tamaño"
            onPointerDown={(e) => handleResizeDown(e, 'se')}
            style={cornerHandleStyle({ bottom: '-7px', right: '-7px', cursor: 'nwse-resize' })}
          />

          {/* Bottom rotate handle */}
          <div
            data-canva-control="rotate"
            title="Arrastra para rotar"
            onPointerDown={handleRotateDown}
            style={{
              position: 'absolute',
              bottom: '-28px',
              left: '50%',
              transform: 'translateX(-50%)',
              width: '20px',
              height: '20px',
              borderRadius: '50%',
              backgroundColor: '#FFFFFF',
              border: '2px solid #7C3AED',
              color: '#7C3AED',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '11px',
              fontWeight: 800,
              cursor: 'grab',
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
              zIndex: 40,
            }}
          >
            ↻
          </div>

          {/* Floating quick actions pill on element */}
          {(onDuplicateEl || onDeleteEl) && (
            <div
              data-canva-control="actions"
              onPointerDown={(e) => e.stopPropagation()}
              style={{
                position: 'absolute',
                top: '-34px',
                right: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                backgroundColor: '#1E1B2E',
                color: '#FFFFFF',
                padding: '3px 6px',
                borderRadius: '999px',
                boxShadow: '0 4px 12px rgba(0,0,0,0.25)',
                zIndex: 50,
                fontSize: '11px',
                fontWeight: 600,
                whiteSpace: 'nowrap',
              }}
            >
              {onDuplicateEl && (
                <button
                  type="button"
                  title="Duplicar elemento"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDuplicateEl(elementKey);
                  }}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    color: '#FFFFFF',
                    cursor: 'pointer',
                    padding: '2px 5px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 600,
                  }}
                >
                  ⧉ Duplicar
                </button>
              )}
              {onDeleteEl && (
                <button
                  type="button"
                  title="Eliminar elemento"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDeleteEl(elementKey);
                  }}
                  style={{
                    border: 'none',
                    background: 'rgba(239,68,68,0.22)',
                    color: '#FCA5A5',
                    cursor: 'pointer',
                    padding: '2px 6px',
                    borderRadius: '6px',
                    fontSize: '11px',
                    fontWeight: 700,
                  }}
                >
                  🗑
                </button>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function InlineText({
  value,
  field,
  editable = false,
  multiline = false,
  onUpdateSlide,
  style = {},
  children,
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value || '');

  if (!editable) return children;

  const commit = () => {
    setEditing(false);
    if (onUpdateSlide && draft !== value) {
      onUpdateSlide({ [field]: draft });
    }
  };

  if (editing) {
    return multiline ? (
      <textarea
        autoFocus
        className="canva-inline-input"
        rows={3}
        value={draft}
        style={style}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Escape') {
            setDraft(value || '');
            setEditing(false);
          }
        }}
      />
    ) : (
      <input
        autoFocus
        type="text"
        className="canva-inline-input"
        value={draft}
        style={style}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter') commit();
          if (e.key === 'Escape') {
            setDraft(value || '');
            setEditing(false);
          }
        }}
      />
    );
  }

  return (
    <div
      title="Doble clic para editar texto o arrastra para mover"
      onDoubleClick={(e) => {
        e.stopPropagation();
        setDraft(value || '');
        setEditing(true);
      }}
    >
      {children}
    </div>
  );
}

function HandleBadge({ handle, theme, rotate = -2.5, style = {} }) {
  if (!handle) return null;
  return (
    <div
      style={{
        display: 'inline-block',
        backgroundColor: theme.accentBg,
        color: theme.accentInk,
        padding: '5px 14px',
        borderRadius: '4px',
        fontFamily: theme.serifFont,
        fontStyle: 'italic',
        fontSize: '18px',
        lineHeight: 1.1,
        transform: `rotate(${rotate}deg)`,
        boxShadow: '0 2px 6px rgba(0,0,0,0.06)',
        ...style,
      }}
    >
      {handle}
    </div>
  );
}

function SectionHeader({ tag, scriptTitle, theme }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '6px' }}>
      {tag && (
        <div
          style={{
            backgroundColor: theme.accentBg,
            color: theme.accentInk,
            padding: '5px 14px',
            fontFamily: theme.headingFont,
            fontSize: '20px',
            fontWeight: 700,
            letterSpacing: '-0.02em',
            lineHeight: 1.2,
          }}
        >
          {tag}
        </div>
      )}
      {scriptTitle && (
        <div
          style={{
            backgroundColor: theme.accentBg,
            color: theme.accentInk,
            padding: '3px 14px',
            fontFamily: theme.scriptFont,
            fontSize: '30px',
            fontWeight: 700,
            lineHeight: 1.05,
            transform: 'rotate(-1deg)',
          }}
        >
          {scriptTitle}
        </div>
      )}
    </div>
  );
}

function renderIllustration(key, theme) {
  switch (key) {
    case 'web-browser':
      return (
        <WebPortfolioBrowserIllustration
          ink={theme.ink}
          accentBg={theme.accentBg}
          accentInk={theme.accentInk}
          secondary={theme.secondary}
        />
      );
    case 'boring-pdf':
      return <BoringPdfIllustration ink={theme.ink} />;
    case 'interactive-web':
      return (
        <InteractiveWebMobileIllustration
          ink={theme.ink}
          accentBg={theme.accentBg}
          accentInk={theme.accentInk}
          secondary={theme.secondary}
        />
      );
    default:
      return null;
  }
}

function PhotoFrame({
  src,
  illustration,
  label,
  theme,
  rotateLabel = -3,
  height = '330px',
  placeholder = 'Sube tu foto',
}) {
  return (
    <div style={{ position: 'relative', width: '100%', height }}>
      {/* Washi tape top accent */}
      <div
        style={{
          position: 'absolute',
          top: '-10px',
          left: '50%',
          transform: 'translateX(-50%) rotate(-1.5deg)',
          width: '86px',
          height: '20px',
          backgroundColor: theme.accentBg,
          opacity: 0.85,
          borderRadius: '2px',
          zIndex: 2,
          boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
        }}
      />
      <div
        style={{
          width: '100%',
          height: '100%',
          borderRadius: '14px',
          overflow: 'hidden',
          backgroundColor: '#FFFFFF',
          border: `2px solid ${theme.ink}`,
          boxShadow: '0 8px 20px rgba(30,30,30,0.08)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {src ? (
          <img
            src={src}
            alt={label || 'Slide image'}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : illustration ? (
          renderIllustration(illustration, theme)
        ) : (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '8px',
              padding: '20px',
              textAlign: 'center',
              color: theme.ink,
              opacity: 0.45,
            }}
          >
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
            <span style={{ fontSize: '13px', fontWeight: 600 }}>{placeholder}</span>
          </div>
        )}
      </div>

      {label && (
        <div
          style={{
            position: 'absolute',
            bottom: '-12px',
            left: '50%',
            transform: `translateX(-50%) rotate(${rotateLabel}deg)`,
            backgroundColor: theme.accentBg,
            color: theme.accentInk,
            padding: '5px 14px',
            borderRadius: '4px',
            fontFamily: theme.serifFont,
            fontStyle: 'italic',
            fontSize: '19px',
            whiteSpace: 'nowrap',
            boxShadow: '0 3px 8px rgba(0,0,0,0.1)',
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
}

export default function SlideCanvas({
  slide,
  theme,
  scale = 1,
  aspect = '4:5',
  slideRef = null,
  editable = false,
  selectedEl = null,
  onSelectEl = null,
  onUpdateSlide = null,
  onDuplicateEl = null,
  onDeleteEl = null,
  animFrame = 0,
}) {
  const fontScale = slide.fontScale || 1;
  const isFrameB = Boolean(slide.animated) && animFrame === 1;
  const canvasHeight = aspect === '9:16' ? 960 : 675;
  const baseStyle = {
    width: '540px',
    height: `${canvasHeight}px`,
    backgroundColor: theme.bg,
    ...(theme.gridBg
      ? {
          backgroundImage: `linear-gradient(to right, ${theme.gridBg} 1px, transparent 1px), linear-gradient(to bottom, ${theme.gridBg} 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }
      : {}),
    color: theme.ink,
    fontFamily: theme.headingFont,
    position: 'relative',
    overflow: 'hidden',
    padding: aspect === '9:16' ? '56px 36px' : '40px 38px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    userSelect: 'none',
  };

  const boxProps = { slide, scale, editable, selectedEl, onSelectEl, onUpdateSlide, onDuplicateEl, onDeleteEl };

  const renderContent = () => {
    const customThemeView = renderThemeSpecificSlide({
      theme,
      slide,
      fontScale,
      isFrameB,
      CanvaBox,
      InlineText,
      boxProps,
      editable,
      onUpdateSlide,
    });
    if (customThemeView) return customThemeView;

    switch (slide.template) {
      case 'cover':
        return (
          <>
            {slide.collageStyle && (
              <StarburstBackdrop
                color="#FBE8A6"
                size={410}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) rotate(${isFrameB ? 18 : 0}deg)`,
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Top decorations */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
              {slide.collageStyle ? (
                <CanvaBox elementKey="receipt" {...boxProps}>
                  <ReceiptDoodle
                    title="Alejita MUA"
                    ink={theme.ink}
                    style={{ transform: `rotate(${isFrameB ? 5 : -7}deg) translateY(${isFrameB ? 4 : 0}px)` }}
                  />
                </CanvaBox>
              ) : slide.showCamera ? (
                <CanvaBox elementKey="camera" {...boxProps}>
                  <RetroCameraSticker
                    ink={theme.ink}
                    burstColor={theme.secondary}
                    accentBg={theme.accentBg}
                    style={{ transform: `rotate(${isFrameB ? 6 : -8}deg)` }}
                  />
                </CanvaBox>
              ) : (
                <div />
              )}

              {slide.collageStyle ? (
                <CanvaBox elementKey="bubbles" {...boxProps} style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <SkyBlueBubble
                    text="HAVE A NICE DAY"
                    color="#64B5E8"
                    style={{ fontSize: '18px', transform: `rotate(${isFrameB ? -5 : 2}deg) translateY(${isFrameB ? -4 : 0}px)` }}
                  />
                  <SkyBlueBubble
                    text=":)"
                    color="#64B5E8"
                    style={{ fontSize: '20px', transform: `rotate(${isFrameB ? 6 : -3}deg)` }}
                  />
                </CanvaBox>
              ) : slide.showFolder ? (
                <CanvaBox elementKey="folder" {...boxProps}>
                  <FavsFolderSticker
                    accentBg={theme.accentBg}
                    accentInk={theme.accentInk}
                    label="favs"
                    style={{ transform: `rotate(${isFrameB ? -6 : 5}deg)` }}
                  />
                </CanvaBox>
              ) : (
                <div />
              )}
            </div>

            {/* Center Headline */}
            <div
              style={{
                position: 'relative',
                zIndex: 1,
                textAlign: 'center',
                padding: '10px 8px',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '18px',
              }}
            >
              {slide.showStars && (
                <>
                  <PinkStarDoodle
                    color={theme.accentBg}
                    stroke={theme.accentInk}
                    size={42}
                    style={{ position: 'absolute', top: '-26px', left: '16px', transform: 'rotate(-14deg)' }}
                  />
                  <PinkStarDoodle
                    color={theme.accentBg}
                    stroke={theme.accentInk}
                    size={34}
                    style={{ position: 'absolute', bottom: '-18px', right: '18px', transform: 'rotate(16deg)' }}
                  />
                </>
              )}

              <CanvaBox elementKey="headline" {...boxProps} style={{ width: '100%' }}>
                <InlineText value={slide.headline} field="headline" editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                  <h1
                    style={{
                      margin: 0,
                      fontSize: `${Math.round(46 * fontScale)}px`,
                      fontWeight: 800,
                      lineHeight: 1.04,
                      letterSpacing: '-0.035em',
                      color: theme.ink,
                    }}
                  >
                    {slide.headline || 'Tu titular aquí'}
                  </h1>
                </InlineText>
              </CanvaBox>

              {slide.pillLabel && (
                <CanvaBox elementKey="pill" {...boxProps}>
                  <InlineText value={slide.pillLabel} field="pillLabel" editable={editable} onUpdateSlide={onUpdateSlide}>
                    {slide.collageStyle ? (
                      <SkyBlueBubble text={slide.pillLabel} color="#64B5E8" style={{ fontSize: '26px', transform: 'rotate(-2deg)' }} />
                    ) : (
                      <div
                        style={{
                          backgroundColor: theme.accentBg,
                          color: theme.accentInk,
                          padding: '8px 20px',
                          borderRadius: '6px',
                          fontFamily: theme.serifFont,
                          fontStyle: 'italic',
                          fontSize: '25px',
                          transform: 'rotate(-2deg)',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
                        }}
                      >
                        {slide.pillLabel}
                      </div>
                    )}
                  </InlineText>
                </CanvaBox>
              )}
            </div>

            {/* Bottom Handle */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 1 }}>
              {slide.showStars && (
                <PinkStarDoodle
                  color={theme.accentBg}
                  stroke={theme.accentInk}
                  size={28}
                  style={{ transform: 'rotate(10deg)' }}
                />
              )}
              <CanvaBox elementKey="handle" {...boxProps}>
                <InlineText value={slide.handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <HandleBadge handle={slide.handle} theme={theme} rotate={2} />
                </InlineText>
              </CanvaBox>
              <div style={{ width: '28px' }} />
            </div>
          </>
        );

      case 'full-collage':
        return (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: '#F6F6F2',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              padding: '28px 30px 26px',
            }}
          >
            {slide.cutoutPrefix ? (
              <>
                {/* Starburst behind character */}
                <StarburstBackdrop
                  color={slide.cutoutPrefix === 'makeup' ? '#F5C7D8' : '#FBE8A6'}
                  size={390}
                  style={{
                    position: 'absolute',
                    top: '48%',
                    left: '52%',
                    transform: `translate(-50%, -50%) rotate(${isFrameB ? 18 : 0}deg)`,
                    zIndex: 0,
                    pointerEvents: 'none',
                  }}
                />

                {/* Multi-piece character rig: bottom (skirt/legs), torso (anchor), head (bobble) */}
                <div
                  style={{
                    position: 'absolute',
                    top: '44px',
                    left: '50%',
                    transform: 'translateX(-47%)',
                    width: slide.cutoutPrefix === 'dancer' ? '345px' : '215px',
                    height: '515px',
                    zIndex: 1,
                    pointerEvents: editable ? 'auto' : 'none',
                  }}
                >
                  {/* Skirt / Bottom */}
                  <CanvaBox
                    elementKey="bottom"
                    {...boxProps}
                    style={{
                      position: 'absolute',
                      top: slide.cutoutPrefix === 'dancer' ? '220px' : '225px',
                      left: 0,
                      width: '100%',
                      zIndex: 1,
                    }}
                  >
                    <img
                      src={`./images/${slide.cutoutPrefix}-bottom.png`}
                      alt="Falda o pantalón"
                      draggable={false}
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        transformOrigin: '50% 8%',
                        transform: isFrameB ? 'rotate(-6deg) translateY(-3px)' : 'rotate(0deg)',
                        pointerEvents: 'none',
                      }}
                    />
                  </CanvaBox>

                  {/* Torso / Shirt (stationary anchor) */}
                  <CanvaBox
                    elementKey="torso"
                    {...boxProps}
                    style={{
                      position: 'absolute',
                      top: slide.cutoutPrefix === 'dancer' ? '122px' : '128px',
                      left: 0,
                      width: '100%',
                      zIndex: 2,
                    }}
                  >
                    <img
                      src={`./images/${slide.cutoutPrefix}-torso.png`}
                      alt="Camisa o blusa"
                      draggable={false}
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        pointerEvents: 'none',
                      }}
                    />
                  </CanvaBox>

                  {/* Head / Face (independent bobblehead snap) */}
                  <CanvaBox
                    elementKey="head"
                    {...boxProps}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      zIndex: 3,
                    }}
                  >
                    <img
                      src={`./images/${slide.cutoutPrefix}-head.png`}
                      alt="Rostro"
                      draggable={false}
                      style={{
                        width: '100%',
                        height: 'auto',
                        display: 'block',
                        transformOrigin: '50% 85%',
                        transform: isFrameB ? 'rotate(9deg) translateY(3px)' : 'rotate(0deg)',
                        pointerEvents: 'none',
                      }}
                    />
                  </CanvaBox>
                </div>

                {/* Top-right speech bubble */}
                {slide.pillLabel && (
                  <CanvaBox
                    elementKey="bubble"
                    {...boxProps}
                    style={{ position: 'absolute', top: '48px', right: '28px', zIndex: 3 }}
                  >
                    <InlineText value={slide.pillLabel} field="pillLabel" editable={editable} onUpdateSlide={onUpdateSlide}>
                      <SkyBlueBubble
                        text={slide.pillLabel}
                        color="#64B5E8"
                        style={{
                          fontSize: '21px',
                          transform: `rotate(${isFrameB ? -6 : 3}deg) translateY(${isFrameB ? -4 : 0}px)`,
                        }}
                      />
                    </InlineText>
                  </CanvaBox>
                )}
              </>
            ) : (
              slide.image1 && (
                <CanvaBox
                  elementKey="photo1"
                  {...boxProps}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                  }}
                >
                  <img
                    src={slide.image1}
                    alt={slide.label1 || 'Collage'}
                    draggable={false}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      objectPosition: 'center 22%',
                      mixBlendMode: 'multiply',
                      pointerEvents: 'none',
                      transform: isFrameB ? 'rotate(3.5deg) translateY(-5px)' : 'rotate(0deg)',
                    }}
                  />
                </CanvaBox>
              )
            )}

            {/* Top-left receipt doodle */}
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <CanvaBox elementKey="receipt" {...boxProps}>
                <InlineText value={slide.label1} field="label1" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <ReceiptDoodle
                    title={slide.label1 || 'Alejita'}
                    ink="#3A261E"
                    style={{
                      transform: `rotate(${isFrameB ? 5 : -7}deg) translateY(${isFrameB ? 4 : 0}px)`,
                      marginTop: '14px',
                    }}
                  />
                </InlineText>
              </CanvaBox>
            </div>

            {/* Mid-left serif copy */}
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '215px', marginTop: 'auto', marginBottom: '26px' }}>
              {slide.body && (
                <CanvaBox elementKey="body" {...boxProps}>
                  <InlineText value={slide.body} field="body" editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                    <p
                      style={{
                        margin: 0,
                        fontFamily: "'Instrument Serif', Georgia, serif",
                        fontSize: `${Math.round(25 * fontScale)}px`,
                        lineHeight: 1.15,
                        color: '#3A261E',
                        letterSpacing: '-0.01em',
                        backgroundColor: 'rgba(246, 246, 242, 0.78)',
                        padding: '4px 6px',
                        borderRadius: '6px',
                        display: 'inline-block',
                      }}
                    >
                      {slide.body}
                    </p>
                  </InlineText>
                </CanvaBox>
              )}
            </div>

            {/* Bottom-center italic handle */}
            <CanvaBox
              elementKey="handle"
              {...boxProps}
              style={{
                position: 'relative',
                zIndex: 2,
                textAlign: 'center',
              }}
            >
              <InlineText value={slide.handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: 'italic',
                    fontSize: '22px',
                    color: '#3A261E',
                  }}
                >
                  {slide.handle || '@alejita_makeup'}
                </div>
              </InlineText>
            </CanvaBox>
          </div>
        );

      case 'image-tip':
        return (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <CanvaBox elementKey="header" {...boxProps}>
                <InlineText value={slide.scriptTitle || slide.tag} field={slide.scriptTitle ? 'scriptTitle' : 'tag'} editable={editable} onUpdateSlide={onUpdateSlide}>
                  <SectionHeader tag={slide.tag} scriptTitle={slide.scriptTitle} theme={theme} />
                </InlineText>
              </CanvaBox>
              {slide.showStars && (
                <CanvaBox elementKey="star" {...boxProps}>
                  <PinkStarDoodle
                    color={theme.accentBg}
                    stroke={theme.accentInk}
                    size={34}
                    style={{ transform: `rotate(${isFrameB ? -6 : 12}deg)` }}
                  />
                </CanvaBox>
              )}
            </div>

            <CanvaBox elementKey="photo1" {...boxProps} style={{ margin: '12px 0' }}>
              <PhotoFrame
                src={slide.image1}
                illustration={slide.illustration1}
                label={slide.label1}
                theme={theme}
                height="275px"
                placeholder="Sube captura o foto de producto"
              />
            </CanvaBox>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {slide.body && (
                <CanvaBox elementKey="body" {...boxProps}>
                  <InlineText value={slide.body} field="body" editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                    <p
                      style={{
                        margin: 0,
                        fontSize: `${Math.round(19 * fontScale)}px`,
                        lineHeight: 1.42,
                        fontWeight: 500,
                        color: theme.ink,
                      }}
                    >
                      {slide.body}
                    </p>
                  </InlineText>
                </CanvaBox>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <CanvaBox elementKey="handle" {...boxProps}>
                  <InlineText value={slide.handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                    <HandleBadge handle={slide.handle} theme={theme} rotate={-2} />
                  </InlineText>
                </CanvaBox>
                {slide.caption && (
                  <CanvaBox elementKey="caption" {...boxProps}>
                    <InlineText value={slide.caption} field="caption" editable={editable} onUpdateSlide={onUpdateSlide}>
                      <span
                        style={{
                          fontFamily: theme.serifFont,
                          fontStyle: 'italic',
                          fontSize: '16px',
                          color: theme.ink,
                          opacity: 0.72,
                        }}
                      >
                        {slide.caption}
                      </span>
                    </InlineText>
                  </CanvaBox>
                )}
              </div>
            </div>
          </>
        );

      case 'diagram':
        return (
          <>
            <CanvaBox elementKey="header" {...boxProps}>
              <InlineText value={slide.scriptTitle || slide.tag} field={slide.scriptTitle ? 'scriptTitle' : 'tag'} editable={editable} onUpdateSlide={onUpdateSlide}>
                <SectionHeader tag={slide.tag} scriptTitle={slide.scriptTitle} theme={theme} />
              </InlineText>
            </CanvaBox>

            <CanvaBox elementKey="body" {...boxProps}>
              <InlineText value={slide.body} field="body" editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <p
                  style={{
                    margin: '10px 0',
                    fontSize: `${Math.round(20 * fontScale)}px`,
                    lineHeight: 1.45,
                    fontWeight: 500,
                    color: theme.ink,
                  }}
                >
                  {slide.body || 'Explica aquí tu regla de oro o paso clave.'}
                </p>
              </InlineText>
            </CanvaBox>

            {slide.showDiagram !== false && (
              <CanvaBox elementKey="diagram" {...boxProps}>
                <div
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.6)',
                    borderRadius: '14px',
                    border: `1.5px solid rgba(30,30,30,0.12)`,
                    padding: '10px 12px',
                  }}
                >
                  <LightingDiagramSVG
                    ink={theme.ink}
                    accentBg={theme.accentBg}
                    accentInk={theme.accentInk}
                    secondary={theme.secondary}
                    slide={slide}
                  />
                </div>
              </CanvaBox>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <CanvaBox elementKey="handle" {...boxProps}>
                <InlineText value={slide.handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <HandleBadge handle={slide.handle} theme={theme} rotate={-1.5} />
                </InlineText>
              </CanvaBox>
              {slide.caption && (
                <CanvaBox elementKey="caption" {...boxProps}>
                  <InlineText value={slide.caption} field="caption" editable={editable} onUpdateSlide={onUpdateSlide}>
                    <span
                      style={{
                        fontFamily: theme.serifFont,
                        fontStyle: 'italic',
                        fontSize: '16px',
                        opacity: 0.75,
                      }}
                    >
                      {slide.caption}
                    </span>
                  </InlineText>
                </CanvaBox>
              )}
            </div>
          </>
        );

      case 'comparison':
        return (
          <>
            <CanvaBox elementKey="header" {...boxProps}>
              <InlineText value={slide.scriptTitle || slide.tag} field={slide.scriptTitle ? 'scriptTitle' : 'tag'} editable={editable} onUpdateSlide={onUpdateSlide}>
                <SectionHeader tag={slide.tag} scriptTitle={slide.scriptTitle} theme={theme} />
              </InlineText>
            </CanvaBox>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                marginTop: '8px',
                marginBottom: '12px',
              }}
            >
              <CanvaBox elementKey="photo1" {...boxProps}>
                <PhotoFrame
                  src={slide.image1}
                  illustration={slide.illustration1}
                  label={slide.label1 || 'Opción A'}
                  theme={theme}
                  rotateLabel={-2.5}
                  height="340px"
                  placeholder="Foto 1"
                />
              </CanvaBox>
              <CanvaBox elementKey="photo2" {...boxProps}>
                <PhotoFrame
                  src={slide.image2}
                  illustration={slide.illustration2}
                  label={slide.label2 || 'Opción B'}
                  theme={theme}
                  rotateLabel={2.5}
                  height="340px"
                  placeholder="Foto 2"
                />
              </CanvaBox>
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '10px',
                marginTop: '8px',
              }}
            >
              {slide.caption && (
                <CanvaBox elementKey="caption" {...boxProps}>
                  <InlineText value={slide.caption} field="caption" editable={editable} onUpdateSlide={onUpdateSlide}>
                    <span
                      style={{
                        fontFamily: theme.serifFont,
                        fontStyle: 'italic',
                        fontSize: '20px',
                        color: theme.ink,
                        opacity: 0.8,
                      }}
                    >
                      {slide.caption}
                    </span>
                  </InlineText>
                </CanvaBox>
              )}
              <CanvaBox elementKey="handle" {...boxProps}>
                <InlineText value={slide.handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <HandleBadge handle={slide.handle} theme={theme} rotate={-1.5} />
                </InlineText>
              </CanvaBox>
            </div>
          </>
        );

      case 'quote':
        return (
          <>
            {slide.collageStyle && (
              <StarburstBackdrop
                color="#FBE8A6"
                size={400}
                style={{
                  position: 'absolute',
                  top: '52%',
                  left: '50%',
                  transform: `translate(-50%, -50%) rotate(${isFrameB ? 18 : 0}deg)`,
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
              <CanvaBox elementKey="header" {...boxProps}>
                <SectionHeader tag={slide.tag} scriptTitle={slide.scriptTitle} theme={theme} />
              </CanvaBox>
              {slide.collageStyle ? (
                <CanvaBox elementKey="bubble" {...boxProps}>
                  <SkyBlueBubble
                    text=":)"
                    color="#64B5E8"
                    style={{ fontSize: '22px', transform: `rotate(${isFrameB ? -6 : 5}deg) translateY(${isFrameB ? -3 : 0}px)` }}
                  />
                </CanvaBox>
              ) : slide.showStars && (
                <PinkStarDoodle
                  color={theme.accentBg}
                  stroke={theme.accentInk}
                  size={34}
                  style={{ transform: `rotate(${isFrameB ? 8 : -10}deg)` }}
                />
              )}
            </div>

            <CanvaBox elementKey="bullets" {...boxProps} style={{ display: 'flex', flexDirection: 'column', gap: '12px', margin: '10px 0', position: 'relative', zIndex: 1 }}>
              {(slide.bullets && slide.bullets.length > 0
                ? slide.bullets
                : ['Punto clave 1', 'Punto clave 2', 'Punto clave 3']
              ).map((item, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: `2px solid ${theme.ink}`,
                    borderRadius: '12px',
                    padding: '14px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
                  }}
                >
                  <span
                    style={{
                      width: '28px',
                      height: '28px',
                      borderRadius: '50%',
                      backgroundColor: theme.accentBg,
                      color: theme.accentInk,
                      display: 'grid',
                      placeItems: 'center',
                      fontWeight: 800,
                      fontSize: '14px',
                      flexShrink: 0,
                    }}
                  >
                    {idx + 1}
                  </span>
                  <span style={{ fontSize: `${Math.round(17 * fontScale)}px`, fontWeight: 600, lineHeight: 1.35, color: '#1C1C1C' }}>{item}</span>
                </div>
              ))}
            </CanvaBox>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
              <CanvaBox elementKey="handle" {...boxProps}>
                <InlineText value={slide.handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <HandleBadge handle={slide.handle} theme={theme} rotate={-2} />
                </InlineText>
              </CanvaBox>
              {slide.pillLabel && (
                <CanvaBox elementKey="pill" {...boxProps}>
                  <InlineText value={slide.pillLabel} field="pillLabel" editable={editable} onUpdateSlide={onUpdateSlide}>
                    <span
                      style={{
                        fontFamily: theme.scriptFont,
                        fontSize: '26px',
                        fontWeight: 700,
                        color: theme.accentInk,
                      }}
                    >
                      {slide.pillLabel}
                    </span>
                  </InlineText>
                </CanvaBox>
              )}
            </div>
          </>
        );

      case 'cta':
      default:
        return (
          <>
            {slide.collageStyle && (
              <StarburstBackdrop
                color="#FBE8A6"
                size={400}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: `translate(-50%, -50%) rotate(${isFrameB ? 18 : 0}deg)`,
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
              {slide.collageStyle ? (
                <CanvaBox elementKey="receipt" {...boxProps}>
                  <ReceiptDoodle
                    title="Gracias!"
                    ink={theme.ink}
                    style={{ transform: `rotate(${isFrameB ? 5 : -6}deg) translateY(${isFrameB ? 3 : 0}px)` }}
                  />
                </CanvaBox>
              ) : slide.showStars ? (
                <PinkStarDoodle
                  color={theme.accentBg}
                  stroke={theme.accentInk}
                  size={36}
                  style={{ transform: 'rotate(-12deg)' }}
                />
              ) : (
                <div />
              )}
              <CanvaBox elementKey="handle" {...boxProps}>
                <InlineText value={slide.handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <HandleBadge handle={slide.handle} theme={theme} rotate={2} />
                </InlineText>
              </CanvaBox>
            </div>

            <div
              style={{
                position: 'relative',
                zIndex: 1,
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '20px',
                padding: '0 10px',
              }}
            >
              <CanvaBox elementKey="headline" {...boxProps} style={{ width: '100%' }}>
                <InlineText value={slide.headline} field="headline" editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: `${Math.round(42 * fontScale)}px`,
                      fontWeight: 800,
                      lineHeight: 1.08,
                      letterSpacing: '-0.03em',
                      color: theme.ink,
                    }}
                  >
                    {slide.headline || 'Guarda este post para la próxima vez'}
                  </h2>
                </InlineText>
              </CanvaBox>

              {slide.pillLabel && (
                <CanvaBox elementKey="pill" {...boxProps}>
                  <InlineText value={slide.pillLabel} field="pillLabel" editable={editable} onUpdateSlide={onUpdateSlide}>
                    {slide.collageStyle ? (
                      <SkyBlueBubble text={slide.pillLabel} color="#64B5E8" style={{ fontSize: '25px', transform: 'rotate(-2deg)' }} />
                    ) : (
                      <div
                        style={{
                          backgroundColor: theme.accentBg,
                          color: theme.accentInk,
                          padding: '8px 22px',
                          borderRadius: '6px',
                          fontFamily: theme.serifFont,
                          fontStyle: 'italic',
                          fontSize: '24px',
                          transform: 'rotate(-1.5deg)',
                        }}
                      >
                        {slide.pillLabel}
                      </div>
                    )}
                  </InlineText>
                </CanvaBox>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', position: 'relative', zIndex: 1 }}>
              {slide.showStars ? (
                <PinkStarDoodle
                  color={theme.accentBg}
                  stroke={theme.accentInk}
                  size={40}
                  style={{ transform: 'rotate(15deg)' }}
                />
              ) : (
                <div />
              )}
              {slide.collageStyle ? (
                <CanvaBox elementKey="bubble" {...boxProps}>
                  <SkyBlueBubble text=":)" color="#64B5E8" style={{ fontSize: '22px', transform: 'rotate(4deg)' }} />
                </CanvaBox>
              ) : slide.showCamera && (
                <RetroCameraSticker
                  ink={theme.ink}
                  burstColor={theme.secondary}
                  accentBg={theme.accentBg}
                  style={{ transform: 'rotate(6deg)' }}
                />
              )}
            </div>
          </>
        );
    }
  };

  return (
    <div
      style={{
        width: `${540 * scale}px`,
        height: `${canvasHeight * scale}px`,
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      <div
        ref={slideRef}
        style={{
          ...baseStyle,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
      >
        {renderContent()}
        {(slide.customElements || []).map((el) => {
          const updateCustom = (patch) => {
            if (!onUpdateSlide) return;
            onUpdateSlide({
              customElements: (slide.customElements || []).map((item) =>
                item.id === el.id ? { ...item, ...patch } : item
              ),
            });
          };
          return (
            <CanvaBox
              key={el.id}
              elementKey={el.id}
              {...boxProps}
              style={{
                position: 'absolute',
                left: `${el.x ?? 80}px`,
                top: `${el.y ?? 140}px`,
                zIndex: el.zIndex ?? 25,
                maxWidth: '460px',
              }}
            >
              {el.type === 'text' && (
                <InlineText
                  value={el.text}
                  field="text"
                  editable={editable}
                  multiline
                  onUpdateSlide={(patch) => updateCustom(patch)}
                >
                  <div
                    style={{
                      fontFamily: el.fontFamily || theme.headingFont,
                      fontSize: `${el.fontSize || 28}px`,
                      fontWeight: el.fontWeight || 700,
                      fontStyle: el.fontStyle || 'normal',
                      color: el.color || theme.ink,
                      backgroundColor: el.bg || 'transparent',
                      padding: el.bg ? '6px 14px' : '2px 4px',
                      borderRadius: el.borderRadius || '8px',
                      lineHeight: 1.2,
                      textAlign: el.textAlign || 'left',
                      whiteSpace: 'pre-wrap',
                    }}
                  >
                    {el.text || 'Texto nuevo'}
                  </div>
                </InlineText>
              )}

              {el.type === 'photo' && (
                <img
                  src={el.src}
                  alt=""
                  draggable={false}
                  style={{
                    width: `${el.width || 190}px`,
                    height: `${el.height || 220}px`,
                    objectFit: 'cover',
                    borderRadius: `${el.borderRadius ?? 12}px`,
                    boxShadow: '0 8px 20px rgba(0,0,0,0.14)',
                    display: 'block',
                    pointerEvents: 'none',
                  }}
                />
              )}

              {el.type === 'sticker' && (
                <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                  {el.kind === 'star' && <PinkStarDoodle color={el.color || '#F5C7D8'} size={72} />}
                  {el.kind === 'camera' && (
                    <RetroCameraSticker
                      ink={theme.ink}
                      burstColor={theme.secondary}
                      accentBg={theme.accentBg}
                    />
                  )}
                  {el.kind === 'bubble' && (
                    <SkyBlueBubble text={el.label || ':)'} color={el.color || '#64B5E8'} style={{ fontSize: '22px' }} />
                  )}
                  {el.kind === 'emoji' && (
                    <span style={{ fontSize: '46px', lineHeight: 1, filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.15))' }}>
                      {el.label || '💋'}
                    </span>
                  )}
                  {el.kind === 'badge' && (
                    <div
                      style={{
                        backgroundColor: el.bg || theme.accentBg,
                        color: el.color || theme.accentInk,
                        padding: '6px 16px',
                        borderRadius: '999px',
                        fontSize: '14px',
                        fontWeight: 700,
                        boxShadow: '0 4px 12px rgba(0,0,0,0.12)',
                      }}
                    >
                      {el.label || 'NEW'}
                    </div>
                  )}
                </div>
              )}
            </CanvaBox>
          );
        })}
      </div>
    </div>
  );
}
