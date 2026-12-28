import React from 'react';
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

export default function SlideCanvas({ slide, theme, scale = 1, slideRef = null }) {
  const baseStyle = {
    width: '540px',
    height: '675px',
    backgroundColor: theme.bg,
    color: theme.ink,
    fontFamily: theme.headingFont,
    position: 'relative',
    overflow: 'hidden',
    padding: '40px 38px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    userSelect: 'none',
  };

  const renderContent = () => {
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
                  transform: 'translate(-50%, -50%)',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Top decorations */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
              {slide.collageStyle ? (
                <ReceiptDoodle
                  title="Alejita MUA"
                  ink={theme.ink}
                  style={{ transform: 'rotate(-7deg)' }}
                />
              ) : slide.showCamera ? (
                <RetroCameraSticker
                  ink={theme.ink}
                  burstColor={theme.secondary}
                  accentBg={theme.accentBg}
                  style={{ transform: 'rotate(-8deg)' }}
                />
              ) : (
                <div />
              )}

              {slide.collageStyle ? (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '8px' }}>
                  <SkyBlueBubble text="HAVE A NICE DAY" color="#64B5E8" style={{ fontSize: '18px', transform: 'rotate(2deg)' }} />
                  <SkyBlueBubble text=":)" color="#64B5E8" style={{ fontSize: '20px', transform: 'rotate(-3deg)' }} />
                </div>
              ) : slide.showFolder ? (
                <FavsFolderSticker
                  accentBg={theme.accentBg}
                  accentInk={theme.accentInk}
                  label="favs"
                  style={{ transform: 'rotate(5deg)' }}
                />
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

              <h1
                style={{
                  margin: 0,
                  fontSize: '46px',
                  fontWeight: 800,
                  lineHeight: 1.04,
                  letterSpacing: '-0.035em',
                  color: theme.ink,
                }}
              >
                {slide.headline || 'Tu titular aquí'}
              </h1>

              {slide.pillLabel && (
                slide.collageStyle ? (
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
                )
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
              <HandleBadge handle={slide.handle} theme={theme} rotate={2} />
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
            {/* Full-bleed seamless cutout image */}
            {slide.image1 && (
              <img
                src={slide.image1}
                alt={slide.label1 || 'Collage'}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'contain',
                  objectPosition: 'center 22%',
                  mixBlendMode: 'multiply',
                  pointerEvents: 'none',
                }}
              />
            )}

            {/* Top-left receipt doodle */}
            <div style={{ position: 'relative', zIndex: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <ReceiptDoodle
                title={slide.label1 || 'Alejita'}
                ink="#3A261E"
                style={{ transform: 'rotate(-7deg)', marginTop: '14px' }}
              />
            </div>

            {/* Mid-left serif copy */}
            <div style={{ position: 'relative', zIndex: 2, maxWidth: '215px', marginTop: 'auto', marginBottom: '26px' }}>
              {slide.body && (
                <p
                  style={{
                    margin: 0,
                    fontFamily: "'Instrument Serif', Georgia, serif",
                    fontSize: '25px',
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
              )}
            </div>

            {/* Bottom-center italic handle */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                textAlign: 'center',
                fontFamily: "'Instrument Serif', Georgia, serif",
                fontStyle: 'italic',
                fontSize: '22px',
                color: '#3A261E',
              }}
            >
              {slide.handle || '@alejita_makeup'}
            </div>
          </div>
        );

      case 'image-tip':
        return (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <SectionHeader tag={slide.tag} scriptTitle={slide.scriptTitle} theme={theme} />
              {slide.showStars && (
                <PinkStarDoodle
                  color={theme.accentBg}
                  stroke={theme.accentInk}
                  size={34}
                  style={{ transform: 'rotate(12deg)' }}
                />
              )}
            </div>

            <div style={{ margin: '12px 0' }}>
              <PhotoFrame
                src={slide.image1}
                illustration={slide.illustration1}
                label={slide.label1}
                theme={theme}
                height="275px"
                placeholder="Sube captura o foto de producto"
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {slide.body && (
                <p
                  style={{
                    margin: 0,
                    fontSize: '19px',
                    lineHeight: 1.42,
                    fontWeight: 500,
                    color: theme.ink,
                  }}
                >
                  {slide.body}
                </p>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <HandleBadge handle={slide.handle} theme={theme} rotate={-2} />
                {slide.caption && (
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
                )}
              </div>
            </div>
          </>
        );

      case 'diagram':
        return (
          <>
            <SectionHeader tag={slide.tag} scriptTitle={slide.scriptTitle} theme={theme} />

            <p
              style={{
                margin: '10px 0',
                fontSize: '20px',
                lineHeight: 1.45,
                fontWeight: 500,
                color: theme.ink,
              }}
            >
              {slide.body || 'Explica aquí tu regla de oro o paso clave.'}
            </p>

            {slide.showDiagram !== false && (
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
                />
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <HandleBadge handle={slide.handle} theme={theme} rotate={-1.5} />
              {slide.caption && (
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
              )}
            </div>
          </>
        );

      case 'comparison':
        return (
          <>
            <SectionHeader tag={slide.tag} scriptTitle={slide.scriptTitle} theme={theme} />

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '16px',
                marginTop: '8px',
                marginBottom: '12px',
              }}
            >
              <PhotoFrame
                src={slide.image1}
                illustration={slide.illustration1}
                label={slide.label1 || 'Opción A'}
                theme={theme}
                rotateLabel={-2.5}
                height="340px"
                placeholder="Foto 1"
              />
              <PhotoFrame
                src={slide.image2}
                illustration={slide.illustration2}
                label={slide.label2 || 'Opción B'}
                theme={theme}
                rotateLabel={2.5}
                height="340px"
                placeholder="Foto 2"
              />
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
              )}
              <HandleBadge handle={slide.handle} theme={theme} rotate={-1.5} />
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
                  transform: 'translate(-50%, -50%)',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative', zIndex: 1 }}>
              <SectionHeader tag={slide.tag} scriptTitle={slide.scriptTitle} theme={theme} />
              {slide.collageStyle ? (
                <SkyBlueBubble text=":)" color="#64B5E8" style={{ fontSize: '22px', transform: 'rotate(5deg)' }} />
              ) : slide.showStars && (
                <PinkStarDoodle
                  color={theme.accentBg}
                  stroke={theme.accentInk}
                  size={34}
                  style={{ transform: 'rotate(-10deg)' }}
                />
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', margin: '10px 0', position: 'relative', zIndex: 1 }}>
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
                  <span style={{ fontSize: '17px', fontWeight: 600, lineHeight: 1.35 }}>{item}</span>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
              <HandleBadge handle={slide.handle} theme={theme} rotate={-2} />
              {slide.pillLabel && (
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
                  transform: 'translate(-50%, -50%)',
                  zIndex: 0,
                  pointerEvents: 'none',
                }}
              />
            )}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', zIndex: 1 }}>
              {slide.collageStyle ? (
                <ReceiptDoodle title="Gracias!" ink={theme.ink} style={{ transform: 'rotate(-6deg)' }} />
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
              <HandleBadge handle={slide.handle} theme={theme} rotate={2} />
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
              <h2
                style={{
                  margin: 0,
                  fontSize: '42px',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  color: theme.ink,
                }}
              >
                {slide.headline || 'Guarda este post para la próxima vez'}
              </h2>

              {slide.pillLabel && (
                slide.collageStyle ? (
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
                )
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
                <SkyBlueBubble text=":)" color="#64B5E8" style={{ fontSize: '22px', transform: 'rotate(4deg)' }} />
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
        height: `${675 * scale}px`,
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
      </div>
    </div>
  );
}
