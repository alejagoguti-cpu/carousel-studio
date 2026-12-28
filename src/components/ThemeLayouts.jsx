import React from 'react';
import { StarburstBackdrop } from './Stickers';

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

  switch (theme.id) {
    // 1. Zine Verde & Rosa (https://pin.it/78oNqK0AS)
    case 'forest-zine':
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#085438',
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.06) 1px, transparent 0), linear-gradient(135deg, rgba(0,0,0,0.16) 0%, transparent 50%, rgba(255,255,255,0.05) 100%)',
            backgroundSize: '18px 18px, 100% 100%',
            padding: '28px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <CanvaBox
            elementKey="star1"
            {...boxProps}
            style={{ position: 'absolute', top: '150px', left: '-24px', zIndex: 1 }}
          >
            <StarburstBackdrop
              color="#A8C832"
              size={150}
              style={{ transform: `rotate(${isFrameB ? 18 : 0}deg)` }}
            />
          </CanvaBox>

          <CanvaBox
            elementKey="star2"
            {...boxProps}
            style={{ position: 'absolute', bottom: '130px', right: '-20px', zIndex: 1 }}
          >
            <StarburstBackdrop
              color="#A8C832"
              size={130}
              style={{ transform: `rotate(${isFrameB ? -16 : 6}deg)` }}
            />
          </CanvaBox>

          {/* Top cutout photo sticker */}
          <CanvaBox elementKey="photo1" {...boxProps} style={{ zIndex: 3, marginTop: '4px' }}>
            <div
              style={{
                width: '126px',
                height: '126px',
                borderRadius: '18px',
                border: '5px solid #F5F4F0',
                overflow: 'hidden',
                transform: `rotate(${isFrameB ? 4 : -4}deg)`,
                boxShadow: '0 8px 20px rgba(0,0,0,0.28)',
                backgroundColor: '#F5F4F0',
              }}
            >
              <img
                src={photo}
                alt="Foto del slide"
                draggable={false}
                style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }}
              />
            </div>
          </CanvaBox>

          {/* Centered macOS Card with pink tape */}
          <CanvaBox
            elementKey="headline"
            {...boxProps}
            style={{
              position: 'relative',
              zIndex: 2,
              width: '100%',
              backgroundColor: '#F5F4F0',
              borderRadius: '16px',
              padding: '16px 22px 24px',
              boxShadow: '0 18px 40px rgba(0,0,0,0.32)',
              color: '#1C1C1C',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: '-12px',
                right: '24px',
                width: '110px',
                height: '24px',
                backgroundColor: '#E89EB8',
                transform: 'rotate(4deg)',
                opacity: 0.92,
                boxShadow: '0 2px 6px rgba(0,0,0,0.12)',
              }}
            />
            <div style={{ display: 'flex', gap: '6px', marginBottom: '16px' }}>
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#E85046' }} />
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#F2BD34' }} />
              <span style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#1FA35B' }} />
            </div>

            <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <h2
                style={{
                  margin: 0,
                  fontSize: `${Math.round(34 * fontScale)}px`,
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: '-0.03em',
                  color: '#1C1C1C',
                }}
              >
                {headlineText}
              </h2>
            </InlineText>

            {subText && (
              <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                <div
                  style={{
                    marginTop: '12px',
                    fontSize: `${Math.round(15 * fontScale)}px`,
                    fontStyle: 'italic',
                    fontWeight: 600,
                    color: '#3A3A3A',
                  }}
                >
                  [ {subText} ]
                </div>
              </InlineText>
            )}

            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              style={{ position: 'absolute', bottom: '-10px', right: '14px' }}
              aria-hidden="true"
            >
              <path d="M4 2L20 11L12 13L15 21L12 22L9 14L4 19V2Z" fill="#1C1C1C" stroke="#F5F4F0" strokeWidth="1.5" />
            </svg>
          </CanvaBox>

          <CanvaBox elementKey="handle" {...boxProps} style={{ zIndex: 2 }}>
            <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
              <div
                style={{
                  fontFamily: "'Instrument Serif', Georgia, serif",
                  fontStyle: 'italic',
                  fontSize: '28px',
                  color: '#A8C832',
                  letterSpacing: '-0.01em',
                }}
              >
                {handle}
              </div>
            </InlineText>
          </CanvaBox>
        </div>
      );

    // 2. Figma Social UI (https://pin.it/3Ov5WyTGC)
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

          <CanvaBox
            elementKey="profileBar"
            {...boxProps}
            style={{
              position: 'relative',
              zIndex: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#FFFFFF',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div
                style={{
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  border: '2px solid #FFFFFF',
                  overflow: 'hidden',
                }}
              >
                <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              <div>
                <div style={{ fontSize: '12px', fontWeight: 800, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
                  ALEJITA MAKEUP
                </div>
                <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <div style={{ fontSize: '11px', fontStyle: 'italic', opacity: 0.9 }}>{handle}</div>
                </InlineText>
              </div>
            </div>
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
              Follow
            </div>
          </CanvaBox>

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

            <CanvaBox
              elementKey="headline"
              {...boxProps}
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
              <InlineText value={slide.tag || 'Makeup Notes'} field="tag" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div style={{ fontSize: '11px', fontWeight: 700, color: '#8E8E93', marginBottom: '6px', textTransform: 'uppercase' }}>
                  {slide.tag || 'Makeup Notes'}
                </div>
              </InlineText>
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
              {subText && (
                <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                  <p style={{ margin: '10px 0 0', fontSize: `${Math.round(15 * fontScale)}px`, color: '#4A4A4F', lineHeight: 1.4 }}>
                    {subText}
                  </p>
                </InlineText>
              )}
            </CanvaBox>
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

    // 4. Swiss Catálogo Azul (https://pin.it/3W6iA6rHK)
    case 'swiss-cobalt': {
      const items =
        slide.bullets && slide.bullets.length > 0
          ? slide.bullets
          : [
              subText || 'Preparación hidratante ligera',
              slide.caption || 'Color suave en capas finas',
              slide.label2 || 'Acabado luminoso real',
            ];
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#FCFBF7',
            backgroundImage:
              'linear-gradient(to right, rgba(35,72,150,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(35,72,150,0.06) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            padding: '26px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            color: '#234896',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 700, letterSpacing: '0.08em' }}>
            <span>ALEJITA MAKEUP STUDIO</span>
            <span>2026</span>
          </div>

          <CanvaBox elementKey="headline" {...boxProps} style={{ textAlign: 'center', margin: '6px 0' }}>
            <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
              <h2
                style={{
                  margin: 0,
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: `${Math.round(32 * fontScale)}px`,
                  fontWeight: 700,
                  lineHeight: 1.05,
                  textTransform: 'uppercase',
                  letterSpacing: '-0.02em',
                  color: '#234896',
                }}
              >
                {headlineText}
              </h2>
            </InlineText>
            <InlineText value={slide.tag || 'edición makeup artist'} field="tag" editable={editable} onUpdateSlide={onUpdateSlide}>
              <div
                style={{
                  display: 'inline-block',
                  marginTop: '10px',
                  border: '1.5px solid #234896',
                  borderRadius: '999px',
                  padding: '4px 16px',
                  fontSize: '12px',
                  fontWeight: 600,
                }}
              >
                {slide.tag || 'edición makeup artist'}
              </div>
            </InlineText>
          </CanvaBox>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', alignItems: 'center' }}>
            <CanvaBox
              elementKey="photo1"
              {...boxProps}
              style={{
                backgroundColor: '#FFFFFF',
                border: '1.5px solid #234896',
                borderRadius: '12px',
                padding: '8px',
                textAlign: 'center',
              }}
            >
              <img
                src={photo}
                alt=""
                draggable={false}
                style={{ width: '100%', height: '160px', objectFit: 'cover', borderRadius: '8px', pointerEvents: 'none' }}
              />
              <InlineText value={slide.label1 || 'LOOK PRINCIPAL'} field="label1" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div style={{ marginTop: '6px', fontSize: '11px', fontWeight: 700 }}>(01) {slide.label1 || 'LOOK PRINCIPAL'}</div>
              </InlineText>
            </CanvaBox>

            <CanvaBox elementKey="bullets" {...boxProps} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {items.slice(0, 3).map((txt, idx) => (
                <div
                  key={idx}
                  style={{
                    border: '1.5px solid #234896',
                    borderRadius: '10px',
                    padding: '10px 12px',
                    backgroundColor: '#FFFFFF',
                    fontSize: '12.5px',
                    fontWeight: 600,
                    lineHeight: 1.3,
                  }}
                >
                  <span style={{ color: '#EB593D', fontWeight: 800, marginRight: '6px' }}>
                    (0{idx + 2})
                  </span>
                  {txt}
                </div>
              ))}
            </CanvaBox>
          </div>

          <CanvaBox elementKey="handle" {...boxProps}>
            <div
              style={{
                borderTop: '1px solid rgba(35,72,150,0.25)',
                paddingTop: '10px',
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '11px',
                fontWeight: 600,
              }}
            >
              <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                <span>CATÁLOGO VISUAL • {handle}</span>
              </InlineText>
              <span>4:5 EDITORIAL</span>
            </div>
          </CanvaBox>
        </div>
      );
    }

    // 5. Planner Verde & Hot Pink (https://pin.it/6quiZothR)
    case 'green-planner':
      return (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: '#1E6F38',
            backgroundImage:
              'linear-gradient(125deg, rgba(255,255,255,0.06) 0%, transparent 45%, rgba(0,0,0,0.18) 100%)',
            padding: '34px 32px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <CanvaBox elementKey="star1" {...boxProps} style={{ position: 'absolute', top: '26px', left: '26px', zIndex: 3 }}>
            <svg
              width="52"
              height="52"
              viewBox="0 0 64 64"
              style={{ transform: `rotate(${isFrameB ? -14 : 6}deg)` }}
              aria-hidden="true"
            >
              <path d="M32 4L39.8 21.8L59 24.1L44.6 37.3L48.4 56.5L32 47L15.6 56.5L19.4 37.3L5 24.1L24.2 21.8L32 4Z" fill="#F2D87A" stroke="#C69C2B" strokeWidth="2" />
            </svg>
          </CanvaBox>
          <CanvaBox elementKey="star2" {...boxProps} style={{ position: 'absolute', bottom: '28px', right: '28px', zIndex: 3 }}>
            <svg
              width="46"
              height="46"
              viewBox="0 0 64 64"
              style={{ transform: `rotate(${isFrameB ? 16 : -8}deg)` }}
              aria-hidden="true"
            >
              <path d="M32 4L39.8 21.8L59 24.1L44.6 37.3L48.4 56.5L32 47L15.6 56.5L19.4 37.3L5 24.1L24.2 21.8L32 4Z" fill="#F2D87A" stroke="#C69C2B" strokeWidth="2" />
            </svg>
          </CanvaBox>

          <CanvaBox
            elementKey="headline"
            {...boxProps}
            style={{
              width: '100%',
              height: '100%',
              backgroundColor: '#141414',
              borderRadius: '26px',
              padding: '14px',
              boxShadow: '0 22px 46px rgba(0,0,0,0.4)',
              position: 'relative',
              zIndex: 2,
            }}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#F2F3F5',
                backgroundImage: 'repeating-linear-gradient(to bottom, transparent, transparent 31px, #BDBFC4 32px)',
                borderRadius: '14px',
                padding: '24px 22px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                textAlign: 'center',
              }}
            >
              <InlineText value={slide.tag || 'PLANNER DE MAKEUP'} field="tag" editable={editable} onUpdateSlide={onUpdateSlide}>
                <div style={{ fontSize: '11.5px', fontWeight: 700, color: '#6C6C70', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                  {slide.tag || 'PLANNER DE MAKEUP'}
                </div>
              </InlineText>

              <div>
                <InlineText value={headlineText} field={headlineField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                  <h2
                    style={{
                      margin: 0,
                      fontSize: `${Math.round(34 * fontScale)}px`,
                      fontWeight: 800,
                      lineHeight: 1.06,
                      letterSpacing: '-0.03em',
                      color: '#F555A8',
                    }}
                  >
                    {headlineText}
                  </h2>
                </InlineText>

                {subText && (
                  <InlineText value={subText} field={subField} editable={editable} multiline onUpdateSlide={onUpdateSlide}>
                    <p style={{ margin: '12px auto 0', maxWidth: '340px', fontSize: `${Math.round(15 * fontScale)}px`, fontWeight: 500, color: '#262626', lineHeight: 1.4 }}>
                      {subText}
                    </p>
                  </InlineText>
                )}

                {slide.image1 && (
                  <div style={{ margin: '12px auto 0', width: '130px', height: '130px', borderRadius: '12px', overflow: 'hidden', border: '2px solid #141414' }}>
                    <img src={slide.image1} alt="" draggable={false} style={{ width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none' }} />
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <InlineText value={handle} field="handle" editable={editable} onUpdateSlide={onUpdateSlide}>
                  <span
                    style={{
                      backgroundColor: '#F2D016',
                      color: '#141414',
                      padding: '4px 12px',
                      borderRadius: '999px',
                      fontSize: '11.5px',
                      fontWeight: 800,
                    }}
                  >
                    {handle}
                  </span>
                </InlineText>
                <span style={{ fontSize: '11.5px', fontWeight: 600, color: '#6C6C70' }}>2026</span>
              </div>
            </div>
          </CanvaBox>
        </div>
      );

    default:
      return null;
  }
}
