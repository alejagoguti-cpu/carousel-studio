import React from 'react';
import { LightingDiagramSVG, PinkStarDoodle, StarburstBackdrop } from './Stickers';

export function renderThemeSpecificSlide({
  theme,
  slide,
  fontScale,
  isFrameB,
  CanvaBox,
  InlineText,
  boxProps,
  editable,
  onUpdateSlide,
}) {
  const headlineText =
    slide.headline || slide.scriptTitle || slide.tag || 'Tu titular aquí';
  const headlineField = slide.headline
    ? 'headline'
    : slide.scriptTitle
      ? 'scriptTitle'
      : 'headline';
  const subText =
    slide.body ||
    slide.pillLabel ||
    (slide.bullets && slide.bullets.length > 0 ? slide.bullets.join(' • ') : '') ||
    slide.caption ||
    '';
  const subField = slide.body
    ? 'body'
    : slide.pillLabel
      ? 'pillLabel'
      : 'body';
  const handle = slide.handle || '@alejita_makeup';
  const photo = slide.image1 || './images/alejita-2.jpg';
  const photo2 = slide.image2 || './images/alejita-3.jpg';
  const isComparison = slide.template === 'comparison';
  const isQuote = slide.template === 'quote';
  const isDiagram = slide.template === 'diagram';

  switch (theme.id) {
    // 1. Apple Notes Beauty (https://pin.it/6R03Kw69A)
    case 'ios-notes':
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#B59B88',
            padding: '28px 26px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Faded vanity / slide photo backdrop */}
          <img
            src={photo}
            alt=""
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.88) saturate(0.85)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(181, 155, 136, 0.28)',
              pointerEvents: 'none',
            }}
          />

          {/* Main Apple Notes Card with hot-pink binder clip */}
          <CanvaBox
            elementKey="headline"
            {...boxProps}
            style={{
              position: 'relative',
              zIndex: 2,
              backgroundColor: '#FFFFFF',
              borderRadius: '18px',
              padding: '16px 20px 22px',
              boxShadow: '0 16px 36px rgba(0,0,0,0.2)',
              marginTop: '18px',
            }}
          >
            {/* Hot-pink binder clip */}
            <div
              style={{
                position: 'absolute',
                top: '-14px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '44px',
                height: '20px',
                borderRadius: '6px',
                backgroundColor: '#E64A8C',
                boxShadow: '0 3px 8px rgba(0,0,0,0.18)',
              }}
            />

            {/* < Notes header */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                color: '#C5A13E',
                fontSize: '13px',
                fontWeight: 700,
                marginBottom: '12px',
              }}
            >
              <span>‹ Notes</span>
              <span>•••</span>
            </div>

            {slide.template === 'comparison' ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '4px' }}>
                {[
                  { src: slide.image1 || './images/alejita-1.jpg', lbl: slide.label1 || 'Look 1' },
                  { src: slide.image2 || './images/alejita-3.jpg', lbl: slide.label2 || 'Look 2' },
                ].map((item, idx) => (
                  <div key={idx} style={{ background: '#FAF8F6', borderRadius: '10px', padding: '6px', border: '1px solid #FADCE6' }}>
                    <img src={item.src} alt="" style={{ width: '100%', height: '130px', objectFit: 'cover', borderRadius: '7px' }} />
                    <div style={{ marginTop: '5px', fontSize: '11.5px', fontWeight: 700, textAlign: 'center', color: '#B91C4A' }}>
                      {item.lbl}
                    </div>
                  </div>
                ))}
              </div>
            ) : slide.template === 'quote' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {(slide.bullets && slide.bullets.length > 0 ? slide.bullets : ['Tip 1', 'Tip 2', 'Tip 3']).map((b, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: `${Math.round(14 * fontScale)}px`, color: '#1A1A1A', fontWeight: 600 }}>
                    <span style={{ width: '16px', height: '16px', borderRadius: '50%', border: '2px solid #C5A13E', display: 'inline-block', flexShrink: 0 }} />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: `${Math.round(30 * fontScale)}px`,
                      fontWeight: 800,
                      lineHeight: 1.38,
                      letterSpacing: '-0.025em',
                      color: '#1A1A1A',
                    }}
                  >
                    <span
                      style={{
                        backgroundColor: '#FADCE6',
                        padding: '1px 6px',
                        borderRadius: '4px',
                        borderLeft: '2px solid #B91C4A',
                        borderRight: '2px solid #B91C4A',
                        boxDecorationBreak: 'clone',
                        WebkitBoxDecorationBreak: 'clone',
                      }}
                    >
                      {headlineText}
                    </span>
                  </h2>
                </InlineText>

                {subText && (
                  <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                    <p style={{ margin: '12px 0 0', fontSize: `${Math.round(15 * fontScale)}px`, color: '#333333', lineHeight: 1.45 }}>
                      {subText}
                    </p>
                  </InlineText>
                )}
              </>
            )}
          </CanvaBox>

          {/* Bottom-right die-cut photo sticker + second mini note */}
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '12px' }}>
            <CanvaBox
              elementKey="pill"
              {...boxProps}
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '14px',
                padding: '12px 16px',
                boxShadow: '0 10px 24px rgba(0,0,0,0.16)',
                maxWidth: '250px',
              }}
            >
              <div style={{ fontSize: '11px', fontWeight: 700, color: '#C5A13E', marginBottom: '4px' }}>
                {slide.tag || 'Beauty Tip'}
              </div>
              <InlineText value={slide.pillLabel || 'Guarda este tip ✨'} field="pillLabel" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div style={{ fontSize: '15px', fontWeight: 700, color: '#1A1A1A' }}>
                  {slide.pillLabel || 'Guarda este tip ✨'}
                </div>
              </InlineText>
            </CanvaBox>

            <CanvaBox elementKey="photo2" {...boxProps}>
              <div
                style={{
                  width: '126px',
                  height: '148px',
                  borderRadius: '14px',
                  border: '4px solid #FFFFFF',
                  overflow: 'hidden',
                  boxShadow: '0 10px 24px rgba(0,0,0,0.22)',
                  transform: `rotate(${isFrameB ? -4 : 4}deg)`,
                }}
              >
                <img
                  src={slide.image2 || photo}
                  alt=""
                  draggable={false}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
                />
              </div>
            </CanvaBox>
          </div>

          <CanvaBox elementKey="handle" {...boxProps} style={{ position: 'relative', zIndex: 2, textAlign: 'center' }}>
            <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
              <span style={{ color: '#FFFFFF', fontSize: '13px', fontWeight: 600, textShadow: '0 1px 4px rgba(0,0,0,0.35)' }}>
                {handle}
              </span>
            </InlineText>
          </CanvaBox>
        </div>
      );

    // 2. Rayas Azules & Chic (https://pin.it/7N1Rj81Gt)
    case 'preppy-stripes':
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#F6F2EA',
            backgroundImage:
              'repeating-linear-gradient(to right, #B4C9EA 0px, #B4C9EA 28px, #F6F2EA 28px, #F6F2EA 56px)',
            padding: '28px 28px 24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Top tilted torn-paper headline strip */}
          <CanvaBox
            elementKey="headline"
            {...boxProps}
            style={{
              backgroundColor: '#EDE6D8',
              padding: '16px 22px',
              borderRadius: '4px',
              boxShadow: '0 6px 18px rgba(0,0,0,0.1)',
              transform: 'rotate(-1.8deg)',
              alignSelf: 'center',
              textAlign: 'center',
              maxWidth: '92%',
            }}
          >
            <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: `${Math.round(38 * fontScale)}px`,
                  fontWeight: 400,
                  lineHeight: 1.05,
                  color: '#111111',
                }}
              >
                {headlineText}
              </h2>
            </InlineText>
          </CanvaBox>

          {/* Center Photo + ♥ ON ♥ pill */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '14px', position: 'relative' }}>
            <CanvaBox elementKey="photo1" {...boxProps}>
              <div
                style={{
                  width: '215px',
                  height: '250px',
                  borderRadius: '10px',
                  border: '6px solid #F6F2EA',
                  boxShadow: '0 12px 26px rgba(0,0,0,0.16)',
                  overflow: 'hidden',
                  transform: `rotate(${isFrameB ? 3 : -2}deg)`,
                  backgroundColor: '#FFFFFF',
                }}
              >
                <img src={photo} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
              </div>
            </CanvaBox>

            <CanvaBox elementKey="pill" {...boxProps}>
              <InlineText value={slide.pillLabel || '♥ ON ♥'} field="pillLabel" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div
                  style={{
                    backgroundColor: '#F6F2EA',
                    border: '1.5px solid #111111',
                    borderRadius: '999px',
                    padding: '6px 14px',
                    fontSize: '12px',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: '#5E1B1E',
                    transform: `rotate(${isFrameB ? -5 : 4}deg)`,
                  }}
                >
                  {slide.pillLabel || '♥ ON ♥'}
                </div>
              </InlineText>
            </CanvaBox>
          </div>

          {/* Bottom taped cream note */}
          <CanvaBox
            elementKey="body"
            {...boxProps}
            style={{
              backgroundColor: '#EDE6D8',
              padding: '16px 20px',
              borderRadius: '4px',
              boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
              transform: 'rotate(1.2deg)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-10px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '76px',
                height: '18px',
                backgroundColor: '#8FA8CC',
                opacity: 0.85,
              }}
            />
            {subText && (
              <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Caveat', cursive",
                    fontSize: `${Math.round(23 * fontScale)}px`,
                    fontWeight: 700,
                    color: '#1D2B44',
                    lineHeight: 1.18,
                    textAlign: 'center',
                  }}
                >
                  {subText}
                </p>
              </InlineText>
            )}
            <div style={{ textAlign: 'center', marginTop: '6px', fontSize: '12px', fontWeight: 700, color: '#5E1B1E' }}>
              {handle}
            </div>
          </CanvaBox>
        </div>
      );

    // 3. Carpeta Favoritos (https://pin.it/5q3SNfIZv)
    case 'folder-favorites':
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#D4E0E8',
            padding: '28px 28px 24px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
            color: '#243952',
          }}
        >
          {/* Top display header */}
          <CanvaBox elementKey="headline" {...boxProps} style={{ textAlign: 'center', zIndex: 2 }}>
            <div style={{ fontSize: '14px', fontWeight: 800, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
              {slide.tag || 'FAVORITOS'}
            </div>
            <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <h2
                style={{
                  margin: '2px 0 0',
                  fontFamily: "'Caveat', cursive",
                  fontSize: `${Math.round(42 * fontScale)}px`,
                  fontWeight: 700,
                  lineHeight: 0.98,
                  color: '#243952',
                }}
              >
                {headlineText}
              </h2>
            </InlineText>
          </CanvaBox>

          {/* Pinstriped Sky-Blue Folder Pocket stuffed with photos */}
          <div style={{ position: 'relative', width: '100%', height: '390px', display: 'flex', justifyContent: 'center', alignItems: 'flex-end' }}>
            {/* Polaroid / Photo peeking out of folder */}
            <CanvaBox
              elementKey="photo1"
              {...boxProps}
              style={{
                position: 'absolute',
                top: '0px',
                left: '48px',
                width: '185px',
                backgroundColor: '#FFFFFF',
                padding: '10px 10px 26px',
                borderRadius: '6px',
                boxShadow: '0 10px 24px rgba(36,57,82,0.18)',
                transform: `rotate(${isFrameB ? -4 : -8}deg)`,
                zIndex: 1,
              }}
            >
              <img src={photo} alt="" draggable={false} style={{ width: '100%', height: '190px', objectFit: 'cover', pointerEvents: 'none' }} />
            </CanvaBox>

            {slide.image2 && (
              <CanvaBox
                elementKey="photo2"
                {...boxProps}
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '42px',
                  width: '160px',
                  backgroundColor: '#FFFFFF',
                  padding: '8px 8px 22px',
                  borderRadius: '6px',
                  boxShadow: '0 10px 24px rgba(36,57,82,0.18)',
                  transform: `rotate(${isFrameB ? 9 : 6}deg)`,
                  zIndex: 1,
                }}
              >
                <img src={slide.image2} alt="" draggable={false} style={{ width: '100%', height: '160px', objectFit: 'cover', pointerEvents: 'none' }} />
              </CanvaBox>
            )}

            {/* Folder front pocket */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                width: '92%',
                height: '220px',
                backgroundColor: '#94C2E2',
                backgroundImage: 'repeating-linear-gradient(to right, #94C2E2 0px, #94C2E2 12px, #A8CFE9 12px, #A8CFE9 24px)',
                borderRadius: '14px',
                border: '2px solid #243952',
                padding: '20px 22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                boxShadow: '0 14px 30px rgba(36,57,82,0.18)',
              }}
            >
              {/* Butter-yellow star */}
              <StarburstBackdrop
                color="#F9E8B2"
                size={68}
                style={{
                  position: 'absolute',
                  top: '-24px',
                  right: '20px',
                  transform: `rotate(${isFrameB ? 18 : 0}deg)`,
                }}
              />
              {subText && (
                <CanvaBox elementKey="body" {...boxProps}>
                  <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                    <p
                      style={{
                        margin: 0,
                        fontSize: `${Math.round(17 * fontScale)}px`,
                        fontWeight: 700,
                        lineHeight: 1.38,
                        color: '#243952',
                        backgroundColor: 'rgba(255,255,255,0.72)',
                        padding: '10px 14px',
                        borderRadius: '10px',
                      }}
                    >
                      {subText}
                    </p>
                  </InlineText>
                </CanvaBox>
              )}
            </div>
          </div>

          <CanvaBox elementKey="handle" {...boxProps}>
            <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
              <span style={{ fontFamily: "'Caveat', cursive", fontSize: '22px', fontWeight: 700, color: '#243952' }}>
                {handle}
              </span>
            </InlineText>
          </CanvaBox>
        </div>
      );

    // 4. Split Editorial Crema (https://pin.it/6jmHRiOyh)
    case 'split-editorial':
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#F7F0BC',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Upper 56% Full-bleed Photo with scattered butter-cream starbursts */}
          <div style={{ position: 'relative', height: '56%', width: '100%', overflow: 'hidden' }}>
            <img
              src={photo}
              alt=""
              draggable={false}
              style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
            />
            <StarburstBackdrop
              color="#FAF3C0"
              size={64}
              style={{
                position: 'absolute',
                top: '22px',
                left: '22px',
                transform: `rotate(${isFrameB ? 20 : 0}deg)`,
              }}
            />
            <StarburstBackdrop
              color="#FAF3C0"
              size={54}
              style={{
                position: 'absolute',
                bottom: '22px',
                right: '26px',
                transform: `rotate(${isFrameB ? -18 : 8}deg)`,
              }}
            />
          </div>

          {/* Lower 44% Textured Pale Butter-Cream Editorial Panel */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#F7F0BC',
              backgroundImage: 'repeating-linear-gradient(to right, rgba(27,17,11,0.03) 0px, rgba(27,17,11,0.03) 14px, transparent 14px, transparent 28px)',
              padding: '22px 30px 20px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              textAlign: 'center',
            }}
          >
            <CanvaBox elementKey="headline" {...boxProps}>
              <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <h2
                  style={{
                    margin: 0,
                    fontSize: `${Math.round(32 * fontScale)}px`,
                    fontWeight: 800,
                    lineHeight: 1.04,
                    letterSpacing: '-0.03em',
                    color: '#1B110B',
                  }}
                >
                  {headlineText}{' '}
                  <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', color: '#DC5B2A', fontWeight: 400 }}>
                    {slide.pillLabel || 'glow'}
                  </span>
                </h2>
              </InlineText>
            </CanvaBox>

            {subText && (
              <CanvaBox elementKey="body" {...boxProps}>
                <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                  <p style={{ margin: '6px 0', fontSize: `${Math.round(15 * fontScale)}px`, fontWeight: 500, color: '#1B110B', lineHeight: 1.35 }}>
                    {subText}
                  </p>
                </InlineText>
              </CanvaBox>
            )}

            <CanvaBox elementKey="handle" {...boxProps}>
              <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '16px', color: '#1B110B', opacity: 0.78 }}>
                  {handle}
                </span>
              </InlineText>
            </CanvaBox>
          </div>
        </div>
      );

    // 5. Figma Social UI (https://pin.it/3Ov5WyTGC)
    case 'figma-social':
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#3E69A8',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '24px 26px',
          }}
        >
          <img
            src={photo}
            alt="Fondo del slide"
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.84) contrast(1.04)',
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg, rgba(20,35,60,0.45) 0%, rgba(20,35,60,0.18) 50%, rgba(20,35,60,0.55) 100%)',
              pointerEvents: 'none',
            }}
          />

          <div
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#FFFFFF',
            }}
          >
            <CanvaBox elementKey="profileBar" {...boxProps} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  border: '2px solid #FFFFFF',
                  overflow: 'hidden',
                }}
              >
                <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  ALEJITA MAKEUP
                </div>
                <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <div style={{ fontSize: '11px', fontStyle: 'italic', opacity: 0.9 }}>{handle}</div>
                </InlineText>
              </div>
            </CanvaBox>
            <CanvaBox elementKey="follow" {...boxProps}>
              <InlineText value={slide.followLabel || 'Follow'} field="followLabel" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div
                  style={{
                    backgroundColor: '#2E9BF0',
                    color: '#FFFFFF',
                    padding: '6px 14px',
                    borderRadius: '999px',
                    fontSize: '12px',
                    fontWeight: 700,
                  }}
                >
                  {slide.followLabel || 'Follow'}
                </div>
              </InlineText>
            </CanvaBox>
          </div>

          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <CanvaBox elementKey="pill" {...boxProps}>
              <InlineText value={slide.pillLabel || '✨ 💕 🔥 💄'} field="pillLabel" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div
                  style={{
                    backgroundColor: '#F4F4F4',
                    padding: '6px 16px',
                    borderRadius: '999px',
                    fontSize: '18px',
                    boxShadow: '0 6px 18px rgba(0,0,0,0.2)',
                    transform: `rotate(${isFrameB ? -4 : 2}deg)`,
                  }}
                >
                  {slide.pillLabel || '✨ 💕 🔥 💄'}
                </div>
              </InlineText>
            </CanvaBox>

            <div
              style={{
                width: '100%',
                backgroundColor: '#F4F4F4',
                borderRadius: '20px',
                padding: '22px 24px',
                boxShadow: '0 16px 36px rgba(0,0,0,0.24)',
                color: '#1E1E1E',
                position: 'relative',
              }}
            >
              <CanvaBox elementKey="tag" {...boxProps} style={{ display: 'inline-block', marginBottom: '6px' }}>
                <InlineText value={slide.tag || 'Makeup Notes'} field="tag" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <div style={{ fontSize: '11px', fontWeight: 700, color: '#8E8E93', textTransform: 'uppercase' }}>
                    {slide.tag || slide.scriptTitle || 'Makeup Notes'}
                  </div>
                </InlineText>
              </CanvaBox>
              {slide.template === 'comparison' ? (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '4px' }}>
                  {[
                    { key: 'photo1', src: slide.image1 || './images/alejita-1.jpg', lbl: slide.label1 || 'Frame A' },
                    { key: 'photo2', src: slide.image2 || './images/alejita-3.jpg', lbl: slide.label2 || 'Frame B' },
                  ].map((item) => (
                    <CanvaBox key={item.key} elementKey={item.key} {...boxProps} style={{ border: '1.5px solid #2E9BF0', borderRadius: '10px', padding: '5px', background: '#FFFFFF', position: 'relative' }}>
                      <img src={item.src} alt="" style={{ width: '100%', height: '140px', objectFit: 'cover', borderRadius: '6px', pointerEvents: 'none' }} />
                      <div style={{ marginTop: '4px', fontSize: '11.5px', fontWeight: 700, color: '#2E9BF0', textAlign: 'center' }}>
                        {item.lbl}
                      </div>
                    </CanvaBox>
                  ))}
                </div>
              ) : slide.template === 'quote' ? (
                <CanvaBox elementKey="bullets" {...boxProps} style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
                  {(slide.bullets && slide.bullets.length > 0 ? slide.bullets : ['Tip 1', 'Tip 2', 'Tip 3']).map((item, idx) => (
                    <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', background: '#FFFFFF', borderRadius: '10px', padding: '9px 12px', borderLeft: '3px solid #2E9BF0' }}>
                      <span style={{ fontSize: '12px', fontWeight: 800, color: '#2E9BF0' }}>0{idx + 1}</span>
                      <span style={{ fontSize: `${Math.round(14 * fontScale)}px`, fontWeight: 600, color: '#1E1E1E' }}>{item}</span>
                    </div>
                  ))}
                </CanvaBox>
              ) : slide.template === 'diagram' ? (
                <CanvaBox elementKey="diagram" {...boxProps} style={{ marginTop: '6px', background: '#FFFFFF', borderRadius: '10px', padding: '6px', border: '1.5px solid #2E9BF0' }}>
                  <LightingDiagramSVG slide={slide} ink="#1E1E1E" accentBg="#EAF1F8" accentInk="#2E9BF0" secondary="#F8D44C" />
                </CanvaBox>
              ) : (
                <>
                  <CanvaBox elementKey="headline" {...boxProps}>
                    <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                      <h2
                        style={{
                          margin: 0,
                          fontSize: `${Math.round(30 * fontScale)}px`,
                          fontWeight: 800,
                          lineHeight: 1.08,
                          letterSpacing: '-0.03em',
                          color: '#1E1E1E',
                        }}
                      >
                        {headlineText}
                      </h2>
                    </InlineText>
                  </CanvaBox>
                  {subText && (
                    <CanvaBox elementKey="body" {...boxProps} style={{ marginTop: '10px' }}>
                      <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                        <p style={{ margin: 0, fontSize: `${Math.round(15 * fontScale)}px`, color: '#4A4A4F', lineHeight: 1.4 }}>
                          {subText}
                        </p>
                      </InlineText>
                    </CanvaBox>
                  )}
                </>
              )}
            </div>
          </div>

          <CanvaBox
            elementKey="handle"
            {...boxProps}
            style={{
              position: 'relative',
              zIndex: 2,
              alignSelf: 'center',
              border: '2px solid #2E9BF0',
              padding: '6px 16px',
              backgroundColor: 'rgba(46, 155, 240, 0.14)',
              transform: `rotate(${isFrameB ? 2 : -2}deg)`,
            }}
          >
            {[
              { top: -4, left: -4 },
              { top: -4, right: -4 },
              { bottom: -4, left: -4 },
              { bottom: -4, right: -4 },
            ].map((pos, i) => (
              <span
                key={i}
                style={{
                  position: 'absolute',
                  width: '7px',
                  height: '7px',
                  background: '#FFFFFF',
                  border: '1.5px solid #2E9BF0',
                  ...pos,
                }}
              />
            ))}
            <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
              <span style={{ color: '#FFFFFF', fontSize: '14px', fontWeight: 700 }}>{handle}</span>
            </InlineText>
            <span
              style={{
                position: 'absolute',
                bottom: '-22px',
                right: '-24px',
                backgroundColor: '#2E9BF0',
                color: '#FFFFFF',
                fontSize: '10px',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '999px',
              }}
            >
              Alejita
            </span>
          </CanvaBox>
        </div>
      );

    // 3. iOS Selection Grid (https://pin.it/QBcHCRSJe)
    case 'ios-moodboard': {
      const cardImgs = [
        slide.image1 || './images/alejita-1.jpg',
        slide.image2 || './images/alejita-2.jpg',
        slide.image1 || './images/alejita-3.jpg',
        slide.image2 || './images/folclore-makeup.jpg',
      ];
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#F7F5EE',
            backgroundImage:
              'linear-gradient(to right, rgba(14,14,14,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,14,14,0.05) 1px, transparent 1px)',
            backgroundSize: '22px 22px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          {[
            { top: '26px', left: '24px', rot: -8 },
            { top: '24px', right: '26px', rot: 7 },
            { bottom: '28px', left: '28px', rot: 6 },
            { bottom: '24px', right: '24px', rot: -7 },
          ].map((pos, idx) => (
            <CanvaBox
              key={idx}
              elementKey={`card${idx}`}
              {...boxProps}
              style={{
                position: 'absolute',
                width: '122px',
                height: '150px',
                borderRadius: '12px',
                overflow: 'hidden',
                boxShadow: '0 8px 22px rgba(0,0,0,0.12)',
                border: '3px solid #FFFFFF',
                transform: `rotate(${pos.rot + (isFrameB ? (idx % 2 === 0 ? 3 : -3) : 0)}deg)`,
                ...pos,
              }}
            >
              <img src={cardImgs[idx]} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
            </CanvaBox>
          ))}

          <CanvaBox
            elementKey="headline"
            {...boxProps}
            style={{
              position: 'relative',
              zIndex: 3,
              textAlign: 'center',
              maxWidth: '340px',
              backgroundColor: 'rgba(247, 245, 238, 0.88)',
              padding: '16px 18px',
              borderRadius: '12px',
            }}
          >
            <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontSize: `${Math.round(44 * fontScale)}px`,
                  fontWeight: 400,
                  lineHeight: 1.02,
                  letterSpacing: '-0.02em',
                  color: '#0E0E0E',
                }}
              >
                <span
                  style={{
                    backgroundColor: 'rgba(169, 209, 252, 0.72)',
                    padding: '0 6px',
                    borderLeft: '2px solid #007AFF',
                    borderRight: '2px solid #007AFF',
                  }}
                >
                  {headlineText}
                </span>
              </h2>
            </InlineText>

            {subText && (
              <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <p
                  style={{
                    margin: '12px 0 14px',
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: `${Math.round(18 * fontScale)}px`,
                    color: '#0E0E0E',
                    lineHeight: 1.25,
                  }}
                >
                  {subText}
                </p>
              </InlineText>
            )}

            <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
              <div
                style={{
                  display: 'inline-block',
                  border: '1.5px solid #007AFF',
                  padding: '3px 12px',
                  fontSize: '14px',
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  color: '#0E0E0E',
                  position: 'relative',
                }}
              >
                by {handle}
              </div>
            </InlineText>
          </CanvaBox>
        </div>
      );
    }

    // 5. Calendario Scrapbook (https://pin.it/3uIdXwsjM)
    case 'calendar-favs': {
      const items =
        slide.bullets && slide.bullets.length > 0
          ? slide.bullets
          : [subText || 'Preparación luminosa', slide.caption || 'Tono durazno suave', slide.label2 || 'Gloss efecto vidrio'];
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#4A4236',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '28px',
          }}
        >
          {/* Dimmed background lifestyle photo */}
          <img
            src={photo}
            alt=""
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.45) contrast(1.05)',
              pointerEvents: 'none',
            }}
          />

          {/* Central iOS Calendar Card */}
          <div
            style={{
              position: 'relative',
              zIndex: 2,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(255, 255, 255, 0.96)',
              borderRadius: '20px',
              padding: '20px 22px',
              boxShadow: '0 22px 48px rgba(0,0,0,0.35)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              color: '#2C2C2C',
            }}
          >
            {/* iOS Calendar Top Nav */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px', fontWeight: 600, color: '#D91E63' }}>
              <span>‹ 2026</span>
              <span style={{ color: '#6E6E6E', fontSize: '11px' }}>{handle}</span>
              <span style={{ letterSpacing: '4px' }}>☰ 🔍 ＋</span>
            </div>

            <CanvaBox elementKey="headline" {...boxProps}>
              <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <h2
                  style={{
                    margin: '6px 0 4px',
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: `${Math.round(30 * fontScale)}px`,
                    fontWeight: 800,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.05,
                    color: '#1F1F1F',
                  }}
                >
                  {headlineText}
                </h2>
              </InlineText>
            </CanvaBox>

            {/* Weekday header */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(7, 1fr)',
                textAlign: 'center',
                fontSize: '10px',
                fontWeight: 700,
                color: '#8E8E93',
                borderBottom: '1px solid #E5E5EA',
                paddingBottom: '6px',
              }}
            >
              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((d, i) => (
                <span key={i}>{d}</span>
              ))}
            </div>

            {isComparison ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', flex: 1, alignItems: 'center', padding: '12px 0' }}>
                <CanvaBox
                  elementKey="photo1"
                  {...boxProps}
                  style={{
                    backgroundColor: '#FFFFFF',
                    padding: '8px 8px 20px',
                    boxShadow: '0 10px 24px rgba(0,0,0,0.14)',
                    transform: 'rotate(-3deg)',
                    border: '1px solid #E5E5EA',
                  }}
                >
                  <img src={photo} alt="" draggable={false} style={{ width: '100%', height: '210px', objectFit: 'cover', pointerEvents: 'none' }} />
                  <div style={{ fontFamily: "'Caveat', cursive", fontSize: '20px', textAlign: 'center', marginTop: '6px' }}>
                    {slide.label1 || 'Favorito 01'}
                  </div>
                </CanvaBox>
                <CanvaBox
                  elementKey="photo2"
                  {...boxProps}
                  style={{
                    backgroundColor: '#FFFFFF',
                    padding: '8px 8px 20px',
                    boxShadow: '0 10px 24px rgba(0,0,0,0.14)',
                    transform: 'rotate(3deg)',
                    border: '1px solid #E5E5EA',
                  }}
                >
                  <img src={photo2} alt="" draggable={false} style={{ width: '100%', height: '210px', objectFit: 'cover', pointerEvents: 'none' }} />
                  <div style={{ fontFamily: "'Caveat', cursive", fontSize: '20px', textAlign: 'center', marginTop: '6px' }}>
                    {slide.label2 || 'Favorito 02'}
                  </div>
                </CanvaBox>
              </div>
            ) : isQuote ? (
              <CanvaBox elementKey="bullets" {...boxProps} style={{ display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, justifyContent: 'center' }}>
                {items.slice(0, 3).map((txt, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '12px 14px',
                      borderRadius: '12px',
                      backgroundColor: idx === 0 ? '#FCE7F3' : '#F8F8FA',
                      border: '1px solid #E5E5EA',
                    }}
                  >
                    <span
                      style={{
                        width: '26px',
                        height: '26px',
                        borderRadius: '50%',
                        backgroundColor: '#D91E63',
                        color: '#FFFFFF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 800,
                        flexShrink: 0,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span style={{ fontSize: '14px', fontWeight: 600, color: '#2C2C2C' }}>{txt}</span>
                  </div>
                ))}
              </CanvaBox>
            ) : isDiagram ? (
              <CanvaBox elementKey="diagram" {...boxProps} style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <LightingDiagramSVG slide={slide} ink="#2C2C2C" accent="#D91E63" />
              </CanvaBox>
            ) : (
              <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', paddingTop: '8px' }}>
                {/* Calendar day grid backdrop */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '10px 4px', textAlign: 'center', fontSize: '12px', fontWeight: 600, color: '#4A4A4A' }}>
                  {Array.from({ length: 28 }, (_, i) => (
                    <div
                      key={i}
                      style={{
                        padding: '6px 0',
                        borderBottom: '1px solid #F2F2F7',
                        ...(i === 13
                          ? { backgroundColor: '#D91E63', color: '#FFFFFF', borderRadius: '999px' }
                          : {}),
                      }}
                    >
                      {i + 1}
                    </div>
                  ))}
                </div>

                {/* Tilted Polaroid Scrapbook Cutout */}
                <CanvaBox
                  elementKey="photo1"
                  {...boxProps}
                  style={{
                    position: 'absolute',
                    right: '8px',
                    bottom: '12px',
                    width: '215px',
                    backgroundColor: '#FFFFFF',
                    padding: '8px 8px 24px',
                    boxShadow: '0 14px 30px rgba(0,0,0,0.22)',
                    transform: `rotate(${isFrameB ? -6 : -3}deg)`,
                    border: '1px solid #E5E5EA',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      top: '-12px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      fontSize: '20px',
                    }}
                  >
                    📎
                  </div>
                  <img src={photo} alt="" draggable={false} style={{ width: '100%', height: '215px', objectFit: 'cover', pointerEvents: 'none' }} />
                </CanvaBox>

                {/* Torn paper handwritten note strip */}
                <CanvaBox
                  elementKey="pill"
                  {...boxProps}
                  style={{
                    position: 'absolute',
                    left: '4px',
                    bottom: '26px',
                    backgroundColor: '#ECE8DF',
                    padding: '8px 16px',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.14)',
                    transform: 'rotate(-2deg)',
                    maxWidth: '210px',
                  }}
                >
                  <InlineText value={subText || slide.tag || 'Favorito del mes'} field={subField} editable={editable} onUpdateSlide={onUpdateSlide}>
                    <div style={{ fontFamily: "'Caveat', cursive", fontSize: '22px', fontWeight: 700, color: '#2C2C2C', lineHeight: 1.1 }}>
                      {subText || slide.tag || 'Favorito del mes'}
                    </div>
                  </InlineText>
                </CanvaBox>
              </div>
            )}

            <CanvaBox elementKey="handle" {...boxProps}>
              <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#D91E63', textAlign: 'right' }}>
                {handle} • FAVS
              </div>
            </CanvaBox>
          </div>
        </div>
      );
    }

    // 6. Coquette Digicam (https://pin.it/2dl7qZlID)
    case 'coquette-cam': {
      const items =
        slide.bullets && slide.bullets.length > 0
          ? slide.bullets
          : [subText || 'Piel glowy natural', slide.caption || 'Rubor rosa coquette', slide.label2 || 'Gloss + delineado fino'];
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#F9F8F6',
            padding: '32px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#1F1F1F',
          }}
        >
          {/* Top thin pill handle */}
          <CanvaBox elementKey="handle" {...boxProps} style={{ alignSelf: 'center' }}>
            <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
              <div
                style={{
                  border: '1px solid #1F1F1F',
                  borderRadius: '999px',
                  padding: '4px 16px',
                  fontSize: '12px',
                  fontStyle: 'italic',
                  fontWeight: 600,
                }}
              >
                {handle}
              </div>
            </InlineText>
          </CanvaBox>

          {/* Heavy sans + italic serif headline */}
          <CanvaBox elementKey="headline" {...boxProps} style={{ textAlign: 'center', position: 'relative', zIndex: 3 }}>
            <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: `${Math.round(36 * fontScale)}px`,
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.02,
                  color: '#1F1F1F',
                }}
              >
                {headlineText}{' '}
                <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontWeight: 400, color: '#E65A8E' }}>
                  makeup 💋
                </span>
              </h2>
            </InlineText>
          </CanvaBox>

          {isComparison ? (
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', alignItems: 'center', position: 'relative', zIndex: 2 }}>
              <CanvaBox
                elementKey="photo1"
                {...boxProps}
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '8px 8px 22px',
                  borderRadius: '10px',
                  boxShadow: '0 10px 24px rgba(0,0,0,0.09)',
                  transform: 'rotate(-3deg)',
                }}
              >
                <img src={photo} alt="" draggable={false} style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '6px', pointerEvents: 'none' }} />
                <div style={{ textAlign: 'center', marginTop: '8px', fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '18px' }}>
                  {slide.label1 || 'Look 01 🎀'}
                </div>
              </CanvaBox>
              <CanvaBox
                elementKey="photo2"
                {...boxProps}
                style={{
                  backgroundColor: '#FFFFFF',
                  padding: '8px 8px 22px',
                  borderRadius: '10px',
                  boxShadow: '0 10px 24px rgba(0,0,0,0.09)',
                  transform: 'rotate(3deg)',
                }}
              >
                <img src={photo2} alt="" draggable={false} style={{ width: '100%', height: '240px', objectFit: 'cover', borderRadius: '6px', pointerEvents: 'none' }} />
                <div style={{ textAlign: 'center', marginTop: '8px', fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '18px' }}>
                  {slide.label2 || 'Look 02 💋'}
                </div>
              </CanvaBox>
            </div>
          ) : isQuote ? (
            <CanvaBox elementKey="bullets" {...boxProps} style={{ display: 'flex', flexDirection: 'column', gap: '12px', zIndex: 2 }}>
              {items.slice(0, 3).map((txt, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor: '#FFFFFF',
                    border: '1.5px solid #F4C2D7',
                    borderRadius: '16px',
                    padding: '14px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    boxShadow: '0 6px 16px rgba(230, 90, 142, 0.08)',
                  }}
                >
                  <span style={{ fontSize: '20px' }}>{idx === 0 ? '🎀' : idx === 1 ? '💋' : '✨'}</span>
                  <span style={{ fontSize: '15px', fontWeight: 600, color: '#1F1F1F' }}>{txt}</span>
                </div>
              ))}
            </CanvaBox>
          ) : isDiagram ? (
            <CanvaBox elementKey="diagram" {...boxProps} style={{ backgroundColor: '#F4C2D7', padding: '14px', borderRadius: '22px' }}>
              <LightingDiagramSVG slide={slide} ink="#1F1F1F" accent="#E65A8E" />
            </CanvaBox>
          ) : (
            <div style={{ position: 'relative', height: '350px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {/* Striped pink swatch behind */}
              <div
                style={{
                  position: 'absolute',
                  width: '260px',
                  height: '290px',
                  backgroundImage: 'repeating-linear-gradient(0deg, #F9D8E6, #F9D8E6 14px, #FFFFFF 14px, #FFFFFF 28px)',
                  transform: 'rotate(5deg)',
                  borderRadius: '8px',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
                }}
              />
              {/* Pink Digicam Frame */}
              <CanvaBox
                elementKey="photo1"
                {...boxProps}
                style={{
                  position: 'relative',
                  width: '275px',
                  backgroundColor: '#E8A6C0',
                  borderRadius: '24px',
                  padding: '18px 18px 22px',
                  boxShadow: '0 16px 34px rgba(0,0,0,0.16)',
                  transform: `rotate(${isFrameB ? -4 : -7}deg)`,
                  border: '2px solid #D98BB0',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', fontSize: '11px', fontWeight: 700, color: '#5A213A' }}>
                  <span>● REC</span>
                  <span>CYBER-SHOT 🎀</span>
                </div>
                <img
                  src={photo}
                  alt=""
                  draggable={false}
                  style={{ width: '100%', height: '215px', objectFit: 'cover', borderRadius: '10px', border: '3px solid #1F1F1F', pointerEvents: 'none' }}
                />
              </CanvaBox>

              {/* Starburst + bow accents */}
              <CanvaBox elementKey="star" {...boxProps} style={{ position: 'absolute', right: '14px', bottom: '18px', zIndex: 5 }}>
                <PinkStarDoodle color="#E65A8E" size={68} />
              </CanvaBox>
            </div>
          )}

          <CanvaBox elementKey="body" {...boxProps} style={{ textAlign: 'center' }}>
            <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <p style={{ margin: 0, fontFamily: "'Instrument Serif', Georgia, serif", fontStyle: 'italic', fontSize: '21px', color: '#1F1F1F' }}>
                {subText || 'Guárdalo para tu próximo look'}
              </p>
            </InlineText>
          </CanvaBox>
        </div>
      );
    }

    // 7. Sticker Mantequilla (https://pin.it/4MBsrGiZ6)
    case 'butter-sticker': {
      const items =
        slide.bullets && slide.bullets.length > 0
          ? slide.bullets
          : [subText || 'Detrás de cámaras', slide.caption || 'Proceso creativo', slide.label2 || 'Tips reales'];
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#3B2B1F',
            padding: '34px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#FFFFFF',
          }}
        >
          {/* Full-bleed background photo */}
          <img
            src={photo}
            alt=""
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.68)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(25,18,12,0.35) 0%, rgba(25,18,12,0.68) 100%)', pointerEvents: 'none' }} />

          <CanvaBox elementKey="handle" {...boxProps} style={{ position: 'relative', zIndex: 2, alignSelf: 'flex-start' }}>
            <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
              <div style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.06em', color: '#EEE69B' }}>
                💌 {handle}
              </div>
            </InlineText>
          </CanvaBox>

          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '18px' }}>
            {/* Butter-yellow die-cut sticker headline */}
            <CanvaBox
              elementKey="headline"
              {...boxProps}
              style={{
                backgroundColor: '#EEE69B',
                color: '#111111',
                padding: '16px 24px',
                borderRadius: '22px',
                boxShadow: '0 10px 26px rgba(0,0,0,0.35)',
                transform: `rotate(${isFrameB ? -1 : -3}deg)`,
                border: '4px solid #EEE69B',
                textAlign: 'center',
                maxWidth: '440px',
              }}
            >
              <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: `${Math.round(40 * fontScale)}px`,
                    fontWeight: 400,
                    lineHeight: 0.98,
                    letterSpacing: '-0.02em',
                    color: '#111111',
                  }}
                >
                  {headlineText}
                </h2>
              </InlineText>
            </CanvaBox>

            {isComparison ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%' }}>
                <CanvaBox elementKey="photo1" {...boxProps} style={{ backgroundColor: '#EEE69B', padding: '6px', borderRadius: '14px' }}>
                  <img src={photo} alt="" draggable={false} style={{ width: '100%', height: '175px', objectFit: 'cover', borderRadius: '10px', pointerEvents: 'none' }} />
                </CanvaBox>
                <CanvaBox elementKey="photo2" {...boxProps} style={{ backgroundColor: '#EEE69B', padding: '6px', borderRadius: '14px' }}>
                  <img src={photo2} alt="" draggable={false} style={{ width: '100%', height: '175px', objectFit: 'cover', borderRadius: '10px', pointerEvents: 'none' }} />
                </CanvaBox>
              </div>
            ) : isQuote ? (
              <CanvaBox elementKey="bullets" {...boxProps} style={{ display: 'flex', flexDirection: 'column', gap: '10px', width: '100%' }}>
                {items.slice(0, 3).map((txt, idx) => (
                  <div
                    key={idx}
                    style={{
                      backgroundColor: '#EEE69B',
                      color: '#111111',
                      padding: '10px 16px',
                      borderRadius: '14px',
                      fontSize: '14px',
                      fontWeight: 700,
                      transform: `rotate(${idx % 2 === 0 ? -1 : 1}deg)`,
                      boxShadow: '0 6px 14px rgba(0,0,0,0.25)',
                    }}
                  >
                    💭 {txt}
                  </div>
                ))}
              </CanvaBox>
            ) : isDiagram ? (
              <CanvaBox elementKey="diagram" {...boxProps} style={{ backgroundColor: '#EEE69B', padding: '12px', borderRadius: '16px', width: '100%' }}>
                <LightingDiagramSVG slide={slide} ink="#111111" accent="#3B2B1F" />
              </CanvaBox>
            ) : (
              <CanvaBox elementKey="body" {...boxProps} style={{ textAlign: 'center', maxWidth: '410px' }}>
                <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                  <p
                    style={{
                      margin: 0,
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontSize: '16px',
                      fontWeight: 500,
                      lineHeight: 1.45,
                      color: '#FFFFFF',
                      textShadow: '0 2px 10px rgba(0,0,0,0.75)',
                    }}
                  >
                    [ {subText || 'Detrás de cámaras de mi estudio de maquillaje'} ]
                  </p>
                </InlineText>
              </CanvaBox>
            )}
          </div>

          <CanvaBox elementKey="bubble" {...boxProps} style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', fontSize: '26px' }}>
            <span>👀</span>
            <span>💭</span>
          </CanvaBox>
        </div>
      );
    }

    // 8. iOS Stories Selection (https://pin.it/3O4vUMbrQ)
    case 'ios-stories': {
      const items =
        slide.bullets && slide.bullets.length > 0
          ? slide.bullets
          : ['Valor', 'Contexto', 'Llamado a la acción'];
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#362A1F',
            padding: '32px 34px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#FFFFFF',
          }}
        >
          {/* Full-bleed golden-hour photo */}
          <img
            src={photo}
            alt=""
            draggable={false}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              filter: 'brightness(0.62)',
              pointerEvents: 'none',
            }}
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(20,16,12,0.5) 0%, rgba(20,16,12,0.35) 55%, rgba(20,16,12,0.65) 100%)', pointerEvents: 'none' }} />

          {/* Top-centered creator monogram & handle */}
          <CanvaBox elementKey="handle" {...boxProps} style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
            <div
              style={{
                width: '38px',
                height: '38px',
                borderRadius: '50%',
                backgroundColor: '#0D0D0D',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: 'italic',
                fontSize: '20px',
              }}
            >
              a<span style={{ color: '#E04A3F' }}>.</span>
            </div>
            <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
              <div style={{ fontSize: '11.5px', fontWeight: 600, fontStyle: 'italic', opacity: 0.92 }}>
                {handle}
              </div>
            </InlineText>
          </CanvaBox>

          {/* Center iOS popover + blue selection headline */}
          <div style={{ position: 'relative', zIndex: 2, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: '12px' }}>
            {/* Floating iOS Action Popover */}
            <div
              style={{
                backgroundColor: '#F7F7F7',
                color: '#111111',
                borderRadius: '10px',
                padding: '6px 14px',
                fontSize: '11.5px',
                fontWeight: 600,
                boxShadow: '0 8px 20px rgba(0,0,0,0.3)',
                display: 'inline-flex',
                gap: '12px',
              }}
            >
              <span>Copy</span>
              <span style={{ color: '#CCCCCC' }}>|</span>
              <span>Select All</span>
              <span style={{ color: '#CCCCCC' }}>|</span>
              <span>Share ›</span>
            </div>

            <CanvaBox elementKey="headline" {...boxProps}>
              <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <h2
                  style={{
                    margin: 0,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: `${Math.round(36 * fontScale)}px`,
                    fontWeight: 800,
                    lineHeight: 1.36,
                    letterSpacing: '-0.02em',
                    color: '#FFFFFF',
                  }}
                >
                  <span
                    style={{
                      backgroundColor: 'rgba(10, 116, 200, 0.85)',
                      padding: '1px 8px',
                      borderRadius: '4px',
                      boxDecorationBreak: 'clone',
                      WebkitBoxDecorationBreak: 'clone',
                    }}
                  >
                    {headlineText}
                  </span>
                </h2>
              </InlineText>
            </CanvaBox>

            {isComparison ? (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', width: '100%' }}>
                <CanvaBox elementKey="photo1" {...boxProps} style={{ border: '2px solid #0A74C8', borderRadius: '12px', overflow: 'hidden' }}>
                  <img src={photo} alt="" draggable={false} style={{ width: '100%', height: '165px', objectFit: 'cover', pointerEvents: 'none' }} />
                </CanvaBox>
                <CanvaBox elementKey="photo2" {...boxProps} style={{ border: '2px solid #0A74C8', borderRadius: '12px', overflow: 'hidden' }}>
                  <img src={photo2} alt="" draggable={false} style={{ width: '100%', height: '165px', objectFit: 'cover', pointerEvents: 'none' }} />
                </CanvaBox>
              </div>
            ) : isDiagram ? (
              <CanvaBox elementKey="diagram" {...boxProps} style={{ backgroundColor: 'rgba(255,255,255,0.92)', borderRadius: '14px', padding: '10px', width: '100%' }}>
                <LightingDiagramSVG slide={slide} ink="#111111" accent="#0A74C8" />
              </CanvaBox>
            ) : (
              <CanvaBox elementKey="bullets" {...boxProps} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '4px' }}>
                {items.slice(0, 3).map((txt, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '18px', fontWeight: 600 }}>
                    <span
                      style={{
                        width: '24px',
                        height: '24px',
                        borderRadius: '50%',
                        border: '1.5px solid #FFFFFF',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '13px',
                      }}
                    >
                      →
                    </span>
                    <span>{txt}</span>
                  </div>
                ))}
              </CanvaBox>
            )}
          </div>

          <CanvaBox elementKey="body" {...boxProps} style={{ position: 'relative', zIndex: 2 }}>
            <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <p style={{ margin: 0, fontSize: '17px', fontWeight: 700, lineHeight: 1.35, color: '#FFFFFF', textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
                {subText || 'En ese orden, siempre funciona.'}
              </p>
            </InlineText>
          </CanvaBox>
        </div>
      );
    }

    // 9. Reel Scrapbook 9:16 (https://www.instagram.com/reel/Dg0CpS2CuUZ/ + https://pin.it/69eQiTTxn)
    case 'reel-scrapbook': {
      const sceneBg = slide.sceneBg || 'stripes';
      const bgStyles = {
        stripes: {
          backgroundColor: '#CBE3F5',
          backgroundImage: 'repeating-linear-gradient(90deg, #CBE3F5, #CBE3F5 26px, #FFFFFF 26px, #FFFFFF 52px)',
          color: '#172554',
        },
        'navy-kraft': {
          backgroundColor: '#313D65',
          color: '#172554',
        },
        'navy-bubble': {
          backgroundColor: '#1E294B',
          backgroundImage:
            'linear-gradient(to right, rgba(147,197,253,0.18) 1.5px, transparent 1.5px), linear-gradient(to bottom, rgba(147,197,253,0.18) 1.5px, transparent 1.5px)',
          backgroundSize: '34px 34px',
          color: '#172554',
        },
        'crimson-note': {
          backgroundColor: '#5B1320',
          backgroundImage: 'repeating-linear-gradient(90deg, #5B1320, #5B1320 6px, #4A0D18 6px, #4A0D18 12px)',
          color: '#1F1F1F',
        },
        'lamp-spotlight': {
          backgroundColor: '#3E0B16',
          color: '#1F1F1F',
        },
        'emerald-grid': {
          backgroundColor: '#14532D',
          backgroundImage:
            'linear-gradient(to right, rgba(220,252,231,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,252,231,0.22) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          color: '#FFFFFF',
        },
        'grid-yellow': {
          backgroundColor: '#FEF9C3',
          backgroundImage:
            'linear-gradient(to right, rgba(23,37,84,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,37,84,0.08) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          color: '#172554',
        },
        clouds: {
          background: 'linear-gradient(180deg, #93C5FD 0%, #DBEAFE 55%, #86EFAC 100%)',
          color: '#172554',
        },
        'navy-stars': {
          backgroundColor: '#172554',
          backgroundImage:
            'radial-gradient(#FDE047 1.5px, transparent 1.5px), radial-gradient(#FFFFFF 1px, transparent 1px)',
          backgroundSize: '42px 42px',
          backgroundPosition: '0 0, 21px 21px',
          color: '#FFFFFF',
        },
        gingham: {
          backgroundColor: '#E0F2FE',
          backgroundImage:
            'linear-gradient(90deg, rgba(147,197,253,0.45) 50%, transparent 50%), linear-gradient(rgba(147,197,253,0.45) 50%, transparent 50%)',
          backgroundSize: '36px 36px',
          color: '#172554',
        },
      };
      const activeBg = bgStyles[sceneBg] || bgStyles.stripes;
      // On kraft, bubble, crimson-note, and spotlight, the center surface is light paper/cone,
      // while emerald-grid and navy-stars have dark surfaces all the way through.
      const isDarkTextSurface = sceneBg === 'navy-stars' || sceneBg === 'emerald-grid';
      const isTopDark = isDarkTextSurface || sceneBg === 'navy-kraft' || sceneBg === 'navy-bubble' || sceneBg === 'crimson-note' || sceneBg === 'lamp-spotlight';
      const items =
        slide.bullets && slide.bullets.length > 0
          ? slide.bullets
          : [subText || 'Ideas grandes', 'Recortes reales', 'Cero filtros'];

      return (
        <div
          key={slide.id}
          style={{
            position: 'absolute',
            inset: 0,
            ...activeBg,
            padding: '44px 32px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          {/* Pinterest Board Cutout Layer */}
          {sceneBg === 'navy-kraft' && (
            <div
              style={{
                position: 'absolute',
                top: '15%',
                left: '8%',
                right: '8%',
                bottom: '16%',
                backgroundColor: '#D6B88D',
                border: '7px solid #FFFFFF',
                borderRadius: '4px',
                boxShadow: '0 18px 40px rgba(0,0,0,0.38)',
                transform: `rotate(${isFrameB ? 1.5 : -1.5}deg)`,
                zIndex: 1,
                pointerEvents: 'none',
              }}
            >
              <div style={{ position: 'absolute', top: '-26px', right: '-14px', fontSize: '42px', transform: `rotate(${isFrameB ? -10 : 6}deg)` }}>
                📢⚡
              </div>
              <div style={{ position: 'absolute', bottom: '-20px', left: '-14px', fontSize: '34px', transform: `rotate(${isFrameB ? 12 : -6}deg)` }}>
                ✴️
              </div>
            </div>
          )}

          {sceneBg === 'navy-bubble' && (
            <div
              style={{
                position: 'absolute',
                top: '14%',
                left: '8%',
                right: '8%',
                bottom: '20%',
                backgroundColor: '#FAF7F0',
                borderRadius: '28px',
                border: '4px solid #FFFFFF',
                boxShadow: '0 16px 36px rgba(0,0,0,0.32)',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            >
              <div style={{ position: 'absolute', bottom: '-34px', left: '16px', fontSize: '40px' }}>
                📢💛
              </div>
              <div style={{ position: 'absolute', bottom: '-26px', right: '26px', fontSize: '28px', color: '#F97316', fontWeight: 900 }}>
                ↙
              </div>
            </div>
          )}

          {sceneBg === 'crimson-note' && (
            <div
              style={{
                position: 'absolute',
                top: '16%',
                left: '9%',
                right: '9%',
                bottom: '16%',
                backgroundColor: '#FBF8F1',
                borderRadius: '4px',
                boxShadow: '0 18px 40px rgba(0,0,0,0.42)',
                transform: `rotate(${isFrameB ? -1 : 1}deg)`,
                zIndex: 1,
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: '-16px',
                  left: '50%',
                  transform: 'translateX(-50%) rotate(-2deg)',
                  width: '120px',
                  height: '30px',
                  backgroundColor: 'rgba(215, 215, 210, 0.82)',
                  boxShadow: '0 2px 6px rgba(0,0,0,0.18)',
                }}
              />
            </div>
          )}

          {sceneBg === 'lamp-spotlight' && (
            <>
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '4px',
                  height: '74px',
                  backgroundColor: '#111111',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '72px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '86px',
                  height: '36px',
                  backgroundColor: '#111111',
                  borderRadius: '44px 44px 6px 6px',
                  zIndex: 2,
                  pointerEvents: 'none',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '106px',
                  left: 0,
                  right: 0,
                  bottom: 0,
                  background: '#FFFFFF',
                  clipPath: 'polygon(41% 0%, 59% 0%, 100% 100%, 0% 100%)',
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
            </>
          )}

          {/* Top minimal creator handle */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 4 }}>
            <CanvaBox elementKey="tag" {...boxProps}>
              <InlineText value={slide.tag || 'REEL'} field="tag" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 800,
                    letterSpacing: '0.08em',
                    color: isTopDark ? 'rgba(255,255,255,0.85)' : '#172554',
                    textTransform: 'uppercase',
                  }}
                >
                  {slide.tag || 'REEL'}
                </div>
              </InlineText>
            </CanvaBox>

            <CanvaBox elementKey="handle" {...boxProps}>
              <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 700,
                    color: isTopDark ? '#FDE047' : '#172554',
                  }}
                >
                  {handle}
                </div>
              </InlineText>
            </CanvaBox>
          </div>

          {/* Kinetic Two-Font Pairing (Sans + Brush Script) directly on the scene */}
          <CanvaBox
            elementKey="headline"
            {...boxProps}
            style={{
              textAlign: 'center',
              position: 'relative',
              zIndex: 4,
              marginTop: sceneBg === 'lamp-spotlight' ? '68px' : '24px',
              padding: '0 14px',
            }}
          >
            <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <h2
                className={slide.elementStyles?.headline?.animation ? '' : 'reel-anim-text'}
                style={{
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: `${Math.round(36 * fontScale)}px`,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  letterSpacing: '-0.03em',
                  color: isDarkTextSurface ? '#FFFFFF' : '#172554',
                  textShadow: isDarkTextSurface ? '0 3px 12px rgba(0,0,0,0.4)' : '0 2px 0 rgba(255,255,255,0.85)',
                }}
              >
                {headlineText}
              </h2>
            </InlineText>
            {slide.scriptTitle && (
              <InlineText value={slide.scriptTitle} field="scriptTitle" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div
                  className="reel-anim-pop"
                  style={{
                    fontFamily: "'Caveat', cursive",
                    fontSize: `${Math.round(46 * fontScale)}px`,
                    fontWeight: 700,
                    lineHeight: 0.94,
                    color: isDarkTextSurface ? '#FDE047' : '#0284C7',
                    textShadow: isDarkTextSurface ? '0 3px 0 #F97316' : '2px 2px 0 #FEF08A',
                    transform: `rotate(${isFrameB ? -2 : 1.5}deg)`,
                    marginTop: '2px',
                    animationDelay: '0.08s',
                  }}
                >
                  {slide.scriptTitle}
                </div>
              </InlineText>
            )}
          </CanvaBox>

          {/* Center Character (ALWAYS present with changing body & face in every Reel scene) */}
          {(() => {
            const fallbackBodies = [
              './images/reel/body-sit-beige.png',
              './images/reel/body-stand-blue.png',
              './images/reel/body-jump-blue.png',
              './images/reel/body-stand-beige.png',
              './images/reel/body-sit-stripes.png',
              './images/reel/body-jump-stripes.png',
            ];
            const fallbackHeads = [
              './images/reel/head-smile-big.png',
              './images/reel/head-smirk-1.png',
              './images/reel/head-laugh.png',
              './images/reel/head-calm.png',
              './images/reel/head-sideeye.png',
              './images/reel/head-sweet.png',
            ];
            const charBody = slide.reelBody || fallbackBodies[0];
            const charHead = slide.reelHead || fallbackHeads[0];

            return (
              <div className="reel-anim-pop" style={{ position: 'relative', zIndex: 5, flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '320px' }}>
                {(sceneBg === 'stripes' || sceneBg === 'navy-stars' || sceneBg === 'clouds') && (
                  <StarburstBackdrop
                    color="#F97316"
                    size={290}
                    style={{
                      position: 'absolute',
                      top: '54%',
                      left: '50%',
                      transform: `translate(-50%, -50%) rotate(${isFrameB ? 16 : 0}deg)`,
                      zIndex: 1,
                      pointerEvents: 'none',
                    }}
                  />
                )}

                {isQuote && items.length > 0 && (
                  <CanvaBox elementKey="bullets" {...boxProps} style={{ position: 'relative', zIndex: 4, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '6px', marginBottom: '4px' }}>
                    {items.slice(0, 3).map((txt, idx) => (
                      <div
                        key={idx}
                        style={{
                          backgroundColor: '#FFFFFF',
                          color: '#172554',
                          padding: '5px 10px',
                          borderRadius: '999px',
                          border: '2px solid #172554',
                          boxShadow: '2px 2px 0 #F97316',
                          fontSize: '11.5px',
                          fontWeight: 800,
                        }}
                      >
                        ✦ {txt}
                      </div>
                    ))}
                  </CanvaBox>
                )}

                <div style={{ position: 'relative', width: '270px', height: isQuote ? '305px' : '350px', zIndex: 2 }}>
                  {/* Headless Outfit Cutout */}
                  <CanvaBox
                    elementKey="photo1"
                    {...boxProps}
                    style={{
                      position: 'absolute',
                      bottom: '0px',
                      left: '50%',
                      transform: `translateX(-50%) rotate(${isFrameB ? 1.5 : -1.5}deg)`,
                      width: isQuote ? '215px' : '245px',
                      zIndex: 2,
                    }}
                  >
                    <img
                      src={charBody}
                      alt="Outfit"
                      draggable={false}
                      style={{
                        width: '100%',
                        height: isQuote ? '215px' : '250px',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 8px 16px rgba(0,0,0,0.22))',
                        pointerEvents: 'none',
                      }}
                    />
                  </CanvaBox>

                  {/* Oversized Bobblehead Face Expression Cutout */}
                  <CanvaBox
                    elementKey="head"
                    {...boxProps}
                    style={{
                      position: 'absolute',
                      top: '0px',
                      left: '50%',
                      transform: `translateX(-50%) rotate(${isFrameB ? -6 : 5}deg) scale(${isFrameB ? 1.04 : 1})`,
                      width: isQuote ? '128px' : '146px',
                      zIndex: 3,
                      transformOrigin: '50% 85%',
                    }}
                  >
                    <img
                      src={charHead}
                      alt="Alejandra Gómez"
                      draggable={false}
                      style={{
                        width: '100%',
                        height: isQuote ? '128px' : '146px',
                        objectFit: 'contain',
                        filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.22))',
                        pointerEvents: 'none',
                      }}
                    />
                  </CanvaBox>
                </div>
              </div>
            );
          })()}

          {/* Bottom kinetic punchline sticker */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', position: 'relative', zIndex: 4 }}>
            <CanvaBox
              elementKey="body"
              {...boxProps}
              style={{
                backgroundColor: isDarkTextSurface ? '#FDE047' : 'rgba(255,255,255,0.92)',
                color: '#172554',
                padding: '8px 16px',
                borderRadius: '999px',
                border: '2px solid #172554',
                boxShadow: '0 4px 14px rgba(0,0,0,0.14)',
                flex: 1,
                textAlign: 'center',
              }}
            >
              <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <p style={{ margin: 0, fontSize: '13.5px', fontWeight: 800, lineHeight: 1.3 }}>
                  {subText || slide.pillLabel || 'Quédate para ver todo 🫶🏽'}
                </p>
              </InlineText>
            </CanvaBox>

            <CanvaBox elementKey="star" {...boxProps}>
              <div className={slide.elementStyles?.star?.animation ? '' : 'reel-anim-float'}>
                <PinkStarDoodle color="#FDE047" size={50} />
              </div>
            </CanvaBox>
          </div>
        </div>
      );
    }

    case 'reel-gingham': {
      const ginghamWorlds = [
        'gingham-yellow',
        'denim',
        'gingham-pink',
        'kraft-clipboard',
        'butter-paws',
        'navy-stitched',
        'yellow-grid',
        'browser-outro',
      ];
      const world = ginghamWorlds.includes(slide.sceneBg)
        ? slide.sceneBg
        : ginghamWorlds[(slideIndex || 0) % ginghamWorlds.length];
      const isAnimated = slide.animated !== false;
      const isFrameB = isAnimated && animFrame === 1;
      const isDarkWorld = world === 'denim' || world === 'navy-stitched' || world === 'browser-outro';

      const worldBgStyle = (() => {
        switch (world) {
          case 'gingham-yellow':
            return {
              backgroundColor: '#FCF4CE',
              backgroundImage:
                'linear-gradient(90deg, rgba(247,227,141,0.55) 50%, transparent 50%), linear-gradient(rgba(247,227,141,0.55) 50%, transparent 50%)',
              backgroundSize: '36px 36px',
            };
          case 'denim':
            return {
              backgroundColor: '#5B7BA0',
              backgroundImage:
                'repeating-linear-gradient(45deg, rgba(255,255,255,0.04) 0 2px, transparent 2px 5px), radial-gradient(circle at 50% 45%, rgba(114,147,184,0.45), rgba(41,71,122,0.5))',
            };
          case 'gingham-pink':
            return {
              backgroundColor: '#FCEBF1',
              backgroundImage:
                'linear-gradient(90deg, rgba(244,195,212,0.58) 50%, transparent 50%), linear-gradient(rgba(244,195,212,0.58) 50%, transparent 50%)',
              backgroundSize: '34px 34px',
            };
          case 'kraft-clipboard':
            return {
              backgroundColor: '#F6D7DF',
              backgroundImage:
                'repeating-linear-gradient(90deg, #F6D7DF 0px, #F6D7DF 22px, #FFF8FA 22px, #FFF8FA 44px)',
            };
          case 'butter-paws':
            return {
              backgroundColor: '#F5E5B0',
              backgroundImage:
                'radial-gradient(rgba(223,75,56,0.07) 2px, transparent 2px)',
              backgroundSize: '26px 26px',
            };
          case 'navy-stitched':
            return {
              backgroundColor: '#1F355E',
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.08) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            };
          case 'yellow-grid':
            return {
              backgroundColor: '#F9E8A2',
              backgroundImage:
                'linear-gradient(to right, rgba(26,26,26,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(26,26,26,0.09) 1px, transparent 1px)',
              backgroundSize: '24px 24px',
            };
          case 'browser-outro':
          default:
            return {
              backgroundColor: '#29477A',
              backgroundImage:
                'radial-gradient(rgba(255,255,255,0.16) 1.5px, transparent 1.5px)',
              backgroundSize: '28px 28px',
            };
        }
      })();

      const fallbackBodies = [
        './images/reel/body-stand-beige.png',
        './images/reel/body-stand-blue.png',
        './images/reel/body-sit-beige.png',
        './images/reel/body-jump-blue.png',
        './images/reel/body-stand-stripes-front.png',
        './images/reel/body-sit-stripes.png',
      ];
      const fallbackHeads = [
        './images/reel/head-smile-big.png',
        './images/reel/head-smirk-1.png',
        './images/reel/head-laugh.png',
        './images/reel/head-sweet.png',
        './images/reel/head-calm.png',
        './images/reel/head-grin.png',
      ];
      const charBody = slide.reelBody || fallbackBodies[(slideIndex || 0) % fallbackBodies.length];
      const charHead = slide.reelHead || fallbackHeads[(slideIndex || 0) % fallbackHeads.length];
      const stickerOutline =
        'drop-shadow(2px 0 0 #FFFFFF) drop-shadow(-2px 0 0 #FFFFFF) drop-shadow(0 2px 0 #FFFFFF) drop-shadow(0 -2px 0 #FFFFFF) drop-shadow(0 8px 14px rgba(0,0,0,0.22))';

      return (
        <div
          style={{
            ...fillStyle,
            ...worldBgStyle,
            padding: '22px 20px 26px',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          {/* World-specific craft overlays */}
          {world === 'denim' && (
            <div
              style={{
                position: 'absolute',
                inset: '14px',
                border: '2px dashed rgba(247,227,141,0.55)',
                borderRadius: '18px',
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />
          )}

          {world === 'navy-stitched' && (
            <div
              style={{
                position: 'absolute',
                inset: '14px',
                border: '2.5px dashed #FCF4CE',
                borderRadius: '20px',
                pointerEvents: 'none',
                zIndex: 1,
              }}
            />
          )}

          {world === 'kraft-clipboard' && (
            <div
              style={{
                position: 'absolute',
                top: '76px',
                left: '26px',
                right: '26px',
                bottom: '54px',
                backgroundColor: '#DDD7C8',
                borderRadius: '18px',
                border: '2px solid #B8AF9C',
                boxShadow: '0 12px 28px rgba(0,0,0,0.14)',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            >
              {/* Brass clipboard clip */}
              <div
                style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '104px',
                  height: '26px',
                  borderRadius: '8px',
                  background: 'linear-gradient(180deg, #EAB308, #CA8A04)',
                  border: '2px solid #854D0E',
                }}
              />
            </div>
          )}

          {world === 'browser-outro' && (
            <div
              style={{
                position: 'absolute',
                top: '78px',
                left: '18px',
                right: '18px',
                bottom: '44px',
                borderRadius: '16px',
                border: '2.5px solid #1A1A1A',
                backgroundColor: '#B2C9E8',
                backgroundImage:
                  'linear-gradient(90deg, rgba(255,255,255,0.45) 50%, transparent 50%), linear-gradient(rgba(255,255,255,0.45) 50%, transparent 50%)',
                backgroundSize: '30px 30px',
                boxShadow: '6px 6px 0 #1A1A1A',
                overflow: 'hidden',
                zIndex: 1,
                pointerEvents: 'none',
              }}
            >
              <div
                style={{
                  height: '32px',
                  backgroundColor: '#FCF4CE',
                  borderBottom: '2px solid #1A1A1A',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '0 10px',
                }}
              >
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#DF4B38', border: '1.5px solid #1A1A1A' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#F7E38D', border: '1.5px solid #1A1A1A' }} />
                <span style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#7EC242', border: '1.5px solid #1A1A1A' }} />
                <div
                  style={{
                    flex: 1,
                    marginLeft: '6px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '999px',
                    border: '1.5px solid #1A1A1A',
                    fontSize: '10px',
                    fontWeight: 700,
                    color: '#1A1A1A',
                    padding: '2px 10px',
                    textAlign: 'center',
                  }}
                >
                  {(slide.handle || '@alejita_makeup').replace('@', '')}&apos;s little corner ♡
                </div>
              </div>
            </div>
          )}

          {/* Top handle + handwritten note */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 6 }}>
            <CanvaBox elementKey="tag" {...boxProps}>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#1A1A1A',
                  padding: '4px 11px',
                  borderRadius: '999px',
                  border: '2px solid #1A1A1A',
                  boxShadow: '2px 2px 0 #DF4B38',
                  fontSize: '11px',
                  fontWeight: 800,
                }}
              >
                {slide.tag || 'note to self ♡'}
              </div>
            </CanvaBox>
            <CanvaBox elementKey="follow" {...boxProps}>
              <div
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: '18px',
                  fontWeight: 700,
                  color: isDarkWorld && world !== 'browser-outro' ? '#F7E38D' : '#1A1A1A',
                }}
              >
                {slide.handle || '@alejita_makeup'}
              </div>
            </CanvaBox>
          </div>

          {/* Upper-third kinetic headline (Sans + Italic Serif mix) */}
          <CanvaBox
            elementKey="headline"
            {...boxProps}
            style={{
              textAlign: 'center',
              position: 'relative',
              zIndex: 6,
              marginTop: world === 'browser-outro' ? '14px' : '6px',
              padding: '0 10px',
            }}
          >
            <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <h2
                className={slide.elementStyles?.headline?.animation ? '' : 'reel-anim-text'}
                style={{
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: `${Math.round(31 * fontScale)}px`,
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: '-0.025em',
                  color: isDarkWorld ? '#FFFFFF' : '#1A1A1A',
                  textShadow: isDarkWorld ? '0 2px 8px rgba(0,0,0,0.45)' : '0 1px 0 rgba(255,255,255,0.8)',
                }}
              >
                {headlineText}
              </h2>
            </InlineText>
            {slide.scriptTitle && (
              <InlineText value={slide.scriptTitle} field="scriptTitle" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div
                  className="reel-anim-pop"
                  style={{
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontStyle: 'italic',
                    fontSize: `${Math.round(42 * fontScale)}px`,
                    fontWeight: 400,
                    lineHeight: 0.96,
                    color: isDarkWorld ? '#F7E38D' : '#1D4ED8',
                    textShadow: isDarkWorld ? '0 2px 0 #1A1A1A' : '1.5px 1.5px 0 #FFFFFF',
                    marginTop: '2px',
                  }}
                >
                  {slide.scriptTitle}
                </div>
              </InlineText>
            )}
          </CanvaBox>

          {/* Center Die-Cut Sticker Character + Craft Stickers */}
          <div
            className="reel-anim-pop"
            style={{
              position: 'relative',
              zIndex: 5,
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '300px',
            }}
          >
            {world === 'denim' && (
              <StarburstBackdrop
                color="#DF4B38"
                size={270}
                style={{
                  position: 'absolute',
                  top: '52%',
                  left: '50%',
                  transform: `translate(-50%, -50%) rotate(${isFrameB ? 14 : 0}deg)`,
                  zIndex: 1,
                  pointerEvents: 'none',
                }}
              />
            )}

            {world === 'gingham-pink' && (
              <div
                style={{
                  position: 'absolute',
                  top: '22px',
                  right: '18px',
                  backgroundColor: '#A7D3F5',
                  border: '2px solid #1A1A1A',
                  padding: '4px 12px',
                  fontWeight: 800,
                  fontSize: '12px',
                  color: '#1A1A1A',
                  transform: 'rotate(7deg)',
                  boxShadow: '2px 2px 0 #1A1A1A',
                  zIndex: 2,
                  pointerEvents: 'none',
                }}
              >
                {slide.pillLabel || 'Makeup & Vibes'}
              </div>
            )}

            {world === 'butter-paws' && (
              <div
                style={{
                  position: 'absolute',
                  top: '18px',
                  left: '16px',
                  border: '3px double #DF4B38',
                  color: '#DF4B38',
                  padding: '3px 9px',
                  fontSize: '10.5px',
                  fontWeight: 900,
                  letterSpacing: '0.08em',
                  transform: 'rotate(-8deg)',
                  zIndex: 4,
                  pointerEvents: 'none',
                }}
              >
                NON-NEGOTIABLE
              </div>
            )}

            <div style={{ position: 'relative', width: '250px', height: '315px', zIndex: 3 }}>
              <CanvaBox
                elementKey="photo1"
                {...boxProps}
                style={{
                  position: 'absolute',
                  bottom: '0px',
                  left: '50%',
                  transform: `translateX(-50%) rotate(${isFrameB ? 1.5 : -1.5}deg)`,
                  width: '225px',
                  zIndex: 2,
                }}
              >
                <img
                  src={charBody}
                  alt="Outfit"
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '225px',
                    objectFit: 'contain',
                    filter: stickerOutline,
                    pointerEvents: 'none',
                  }}
                />
              </CanvaBox>

              <CanvaBox
                elementKey="head"
                {...boxProps}
                style={{
                  position: 'absolute',
                  top: '0px',
                  left: '50%',
                  transform: `translateX(-50%) rotate(${isFrameB ? -5 : 5}deg)`,
                  width: '136px',
                  zIndex: 3,
                  transformOrigin: '50% 85%',
                }}
              >
                <img
                  src={charHead}
                  alt="Alejandra Gómez"
                  draggable={false}
                  style={{
                    width: '100%',
                    height: '136px',
                    objectFit: 'contain',
                    filter: stickerOutline,
                    pointerEvents: 'none',
                  }}
                />
              </CanvaBox>
            </div>
          </div>

          {/* Bottom pill + star */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', position: 'relative', zIndex: 6 }}>
            <CanvaBox
              elementKey="body"
              {...boxProps}
              style={{
                backgroundColor: world === 'butter-paws' ? '#1E88E5' : '#FFFFFF',
                color: world === 'butter-paws' ? '#FFFFFF' : '#1A1A1A',
                padding: '8px 14px',
                borderRadius: '18px',
                border: '2px solid #1A1A1A',
                boxShadow: '3px 3px 0 #1A1A1A',
                flex: 1,
                textAlign: 'center',
              }}
            >
              <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <p style={{ margin: 0, fontSize: '13px', fontWeight: 700, lineHeight: 1.3 }}>
                  {subText || slide.pillLabel || 'note to self ♡'}
                </p>
              </InlineText>
            </CanvaBox>

            <CanvaBox elementKey="star" {...boxProps}>
              <div className={slide.elementStyles?.star?.animation ? '' : 'reel-anim-float'}>
                <PinkStarDoodle color="#DF4B38" size={44} />
              </div>
            </CanvaBox>
          </div>
        </div>
      );
    }

    case 'reel-wardrobe': {
      const isAnimated = slide.animated !== false;
      const isFrameB = isAnimated && animFrame === 1;
      const isBwOpening =
        slide.sceneBg === 'wardrobe-bw' ||
        (!['wardrobe-open', 'wardrobe-closed'].includes(slide.sceneBg) && slideIndex === 0);
      const isClosedDoors = slide.sceneBg === 'wardrobe-closed';

      const fallbackBodies = [
        './images/reel/body-stand-beige.png',
        './images/reel/body-stand-blue.png',
        './images/reel/body-stand-stripes-front.png',
        './images/reel/body-stand-beige-heels.png',
        './images/reel/body-jump-blue.png',
        './images/reel/body-sit-beige.png',
      ];
      const fallbackHeads = [
        './images/reel/head-smile-big.png',
        './images/reel/head-smirk-1.png',
        './images/reel/head-laugh.png',
        './images/reel/head-sweet.png',
        './images/reel/head-calm.png',
        './images/reel/head-grin.png',
      ];
      const charBody = slide.reelBody || fallbackBodies[(slideIndex || 0) % fallbackBodies.length];
      const charHead = slide.reelHead || fallbackHeads[(slideIndex || 0) % fallbackHeads.length];

      return (
        <div
          style={{
            ...fillStyle,
            backgroundColor: isBwOpening ? '#FFFFFF' : '#FDF2F7',
            backgroundImage: isBwOpening
              ? 'repeating-linear-gradient(90deg, #FFFFFF 0 26px, #F5F5F5 26px 52px)'
              : 'repeating-linear-gradient(90deg, #F7C5DF 0 26px, #FFFFFF 26px 52px)',
            padding: '16px 14px 20px',
            justifyContent: 'space-between',
            overflow: 'hidden',
          }}
        >
          {/* Planked wood floor */}
          <div
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              height: '132px',
              backgroundColor: isBwOpening ? '#FFFFFF' : '#F5EFE6',
              borderTop: '2.5px solid #1A1A1A',
              backgroundImage:
                'repeating-linear-gradient(90deg, transparent 0 58px, rgba(26,26,26,0.22) 58px 60px)',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          />

          {/* Hand-drawn chandelier at top */}
          <svg
            width="230"
            height="66"
            viewBox="0 0 230 66"
            style={{
              position: 'absolute',
              top: '0px',
              left: '50%',
              transform: 'translateX(-50%)',
              zIndex: 2,
              pointerEvents: 'none',
            }}
          >
            <line x1="115" y1="0" x2="115" y2="24" stroke="#1A1A1A" strokeWidth="2.5" />
            <path d="M40 34 Q115 56 190 34" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M72 32 Q115 48 158 32" fill="none" stroke="#1A1A1A" strokeWidth="2" strokeLinecap="round" />
            {[40, 76, 115, 154, 190].map((cx, i) => (
              <g key={i}>
                <rect x={cx - 4} y={i === 2 ? 18 : 20} width="8" height="16" rx="2" fill={isBwOpening ? '#FFFFFF' : '#93C5FD'} stroke="#1A1A1A" strokeWidth="1.8" />
                <path d={`M${cx} ${i === 2 ? 9 : 11} Q${cx + 4} ${i === 2 ? 14 : 16} ${cx} ${i === 2 ? 18 : 20} Q${cx - 4} ${i === 2 ? 14 : 16} ${cx} ${i === 2 ? 9 : 11} Z`} fill={isBwOpening ? '#FFFFFF' : '#FDE047'} stroke="#1A1A1A" strokeWidth="1.3" />
              </g>
            ))}
          </svg>

          {/* Cropped wall frame (left) & coral fringed lamp (right) */}
          <div
            style={{
              position: 'absolute',
              top: '126px',
              left: '-14px',
              width: '44px',
              height: '88px',
              backgroundColor: isBwOpening ? '#FFFFFF' : '#FDE2D2',
              border: '2.5px solid #1A1A1A',
              borderRadius: '4px',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          />
          <div
            style={{
              position: 'absolute',
              bottom: '84px',
              right: '-10px',
              width: '46px',
              height: '62px',
              backgroundColor: isBwOpening ? '#FFFFFF' : '#F48C8C',
              border: '2.5px solid #1A1A1A',
              borderRadius: '18px 18px 4px 4px',
              zIndex: 1,
              pointerEvents: 'none',
            }}
          />

          {/* Top subtle handle + optional headline */}
          <div style={{ position: 'relative', zIndex: 7, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <CanvaBox elementKey="tag" {...boxProps}>
              <div
                style={{
                  backgroundColor: '#FFFFFF',
                  color: '#1A1A1A',
                  padding: '3px 10px',
                  borderRadius: '999px',
                  border: '2px solid #1A1A1A',
                  fontSize: '10.5px',
                  fontWeight: 800,
                }}
              >
                {slide.tag || `LOOK 0${(slideIndex || 0) + 1}`}
              </div>
            </CanvaBox>
            <CanvaBox elementKey="follow" {...boxProps}>
              <div
                style={{
                  fontFamily: "'Caveat', cursive",
                  fontSize: '18px',
                  fontWeight: 700,
                  color: '#1A1A1A',
                  backgroundColor: 'rgba(255,255,255,0.85)',
                  padding: '1px 8px',
                  borderRadius: '999px',
                }}
              >
                {slide.handle || '@alejita_makeup'}
              </div>
            </CanvaBox>
          </div>

          <CanvaBox
            elementKey="headline"
            {...boxProps}
            style={{
              textAlign: 'center',
              position: 'relative',
              zIndex: 7,
              marginTop: '14px',
              padding: '0 10px',
            }}
          >
            <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <h2
                className={slide.elementStyles?.headline?.animation ? '' : 'reel-anim-text'}
                style={{
                  margin: 0,
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontSize: `${Math.round(25 * fontScale)}px`,
                  fontWeight: 800,
                  lineHeight: 1.08,
                  color: '#1A1A1A',
                  backgroundColor: 'rgba(255,255,255,0.86)',
                  display: 'inline-block',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  border: '2px solid #1A1A1A',
                }}
              >
                {headlineText}
              </h2>
            </InlineText>
          </CanvaBox>

          {/* Ornate Arched-Crown Pistachio Wardrobe */}
          <div
            style={{
              position: 'relative',
              zIndex: 4,
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: isClosedDoors ? `rotate(${isFrameB ? 5 : -5}deg)` : 'none',
              transition: 'transform 0.16s steps(2, end)',
              marginTop: '6px',
            }}
          >
            <div
              style={{
                position: 'relative',
                width: '258px',
                height: '382px',
                backgroundColor: isBwOpening ? '#FFFFFF' : '#C7E88B',
                border: '3px solid #1A1A1A',
                borderRadius: '26px 26px 10px 10px',
                boxShadow: '0 10px 24px rgba(0,0,0,0.16)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                padding: '28px 14px 16px',
              }}
            >
              {/* Carved smiling crest motif */}
              <div
                style={{
                  position: 'absolute',
                  top: '-18px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  width: '86px',
                  height: '34px',
                  backgroundColor: isBwOpening ? '#FFFFFF' : '#C7E88B',
                  border: '3px solid #1A1A1A',
                  borderRadius: '44px 44px 8px 8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '12px',
                  fontWeight: 900,
                  color: '#1A1A1A',
                }}
              >
                ◡‿◡
              </div>

              {isClosedDoors ? (
                /* Closed sky-blue doors with coral-red hand-painted hearts */
                <div
                  style={{
                    width: '100%',
                    flex: 1,
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '6px',
                  }}
                >
                  {[0, 1].map((door) => (
                    <div
                      key={door}
                      style={{
                        backgroundColor: '#B5D8EB',
                        border: '2.5px solid #1A1A1A',
                        borderRadius: '10px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'space-around',
                        padding: '16px 4px',
                        fontSize: '20px',
                        color: '#DF6B52',
                      }}
                    >
                      <span>♥</span>
                      <span>♥</span>
                      <span>♥</span>
                      <span>♥</span>
                    </div>
                  ))}
                </div>
              ) : (
                /* Open Wardrobe Portal with Alejandra's full-color character inside */
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    flex: 1,
                    backgroundColor: '#F5EFE6',
                    border: '2.5px solid #1A1A1A',
                    borderRadius: '10px',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'flex-end',
                    justifyContent: 'center',
                  }}
                >
                  {/* Inner door left sticker flap */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '10px',
                      left: '6px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      fontSize: '15px',
                      zIndex: 2,
                      pointerEvents: 'none',
                    }}
                  >
                    <span>✋</span>
                    <span>🌸</span>
                  </div>
                  {/* Inner door right sticker flap */}
                  <div
                    style={{
                      position: 'absolute',
                      top: '10px',
                      right: '6px',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '8px',
                      fontSize: '15px',
                      zIndex: 2,
                      pointerEvents: 'none',
                    }}
                  >
                    <span>☮️</span>
                    <span>🌷</span>
                  </div>

                  {/* Character inside the wardrobe portal (always full-color) */}
                  <div style={{ position: 'relative', width: '210px', height: '300px', zIndex: 4 }}>
                    <CanvaBox
                      elementKey="photo1"
                      {...boxProps}
                      style={{
                        position: 'absolute',
                        bottom: '0px',
                        left: '50%',
                        transform: `translateX(-50%) rotate(${isFrameB ? 1.5 : -1.5}deg)`,
                        width: '195px',
                        zIndex: 2,
                      }}
                    >
                      <img
                        src={charBody}
                        alt="Outfit"
                        draggable={false}
                        style={{
                          width: '100%',
                          height: '205px',
                          objectFit: 'contain',
                          filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.2))',
                          pointerEvents: 'none',
                        }}
                      />
                    </CanvaBox>
                    <CanvaBox
                      elementKey="head"
                      {...boxProps}
                      style={{
                        position: 'absolute',
                        top: '4px',
                        left: '50%',
                        transform: `translateX(-50%) rotate(${isFrameB ? -5 : 5}deg)`,
                        width: '122px',
                        zIndex: 3,
                        transformOrigin: '50% 85%',
                      }}
                    >
                      <img
                        src={charHead}
                        alt="Alejandra Gómez"
                        draggable={false}
                        style={{
                          width: '100%',
                          height: '122px',
                          objectFit: 'contain',
                          filter: 'drop-shadow(0 5px 10px rgba(0,0,0,0.2))',
                          pointerEvents: 'none',
                        }}
                      />
                    </CanvaBox>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Bottom editable pill */}
          <div style={{ position: 'relative', zIndex: 7, display: 'flex', justifyContent: 'center' }}>
            <CanvaBox
              elementKey="body"
              {...boxProps}
              style={{
                backgroundColor: '#FFFFFF',
                color: '#1A1A1A',
                padding: '7px 14px',
                borderRadius: '999px',
                border: '2px solid #1A1A1A',
                boxShadow: '2px 2px 0 #1A1A1A',
                textAlign: 'center',
              }}
            >
              <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <p style={{ margin: 0, fontSize: '12.5px', fontWeight: 700, lineHeight: 1.25 }}>
                  {subText || slide.pillLabel || 'Dejando que mi clóset elija hoy 🪄💝'}
                </p>
              </InlineText>
            </CanvaBox>
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}
