import { useState } from 'react';
import { resolvePublicAssetPath } from '../utils/assetPath';

/**
 * Reusable machined 3D metallic frame for event posters.
 * - Preserves natural aspect ratio via object-fit: contain (never crops content).
 * - Reserves initial aspect-ratio space to prevent cumulative layout shift (CLS).
 * - Provides graceful fallback if an image is missing or renamed.
 */
export default function PosterFrame({
  imagePath,
  altText,
  badgeText,
  priority = false,
  className = '',
}) {
  const [aspectRatio, setAspectRatio] = useState('3 / 4');
  const [hasLoaded, setHasLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const resolvedSrc = resolvePublicAssetPath(imagePath);

  const handleLoad = (e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth > 0 && naturalHeight > 0) {
      setAspectRatio(`${naturalWidth} / ${naturalHeight}`);
    }
    setHasLoaded(true);
    setHasError(false);
  };

  return (
    <div className={`poster-frame-outer ${className}`}>
      {/* Corner machined hex rivets */}
      <span className="poster-rivet poster-rivet-tl" aria-hidden="true" />
      <span className="poster-rivet poster-rivet-tr" aria-hidden="true" />
      <span className="poster-rivet poster-rivet-bl" aria-hidden="true" />
      <span className="poster-rivet poster-rivet-br" aria-hidden="true" />

      {/* Subtle cyan top optical rim */}
      <span className="poster-rim-glow" aria-hidden="true" />

      <div className="poster-frame-inner">
        {badgeText && (
          <div className="poster-frame-meta">
            <span className="poster-badge">{badgeText}</span>
          </div>
        )}

        <div
          className={`poster-media-box ${hasLoaded ? 'is-loaded' : ''}`}
          style={{ aspectRatio }}
        >
          {!hasError ? (
            <img
              src={resolvedSrc}
              alt={altText}
              className="poster-image"
              loading={priority ? 'eager' : 'lazy'}
              decoding={priority ? 'sync' : 'async'}
              fetchPriority={priority ? 'high' : 'auto'}
              onLoad={handleLoad}
              onError={() => setHasError(true)}
            />
          ) : (
            <div className="poster-missing-state" role="img" aria-label={altText}>
              <p className="poster-missing-title">Poster Image Not Found</p>
              <p className="poster-missing-hint">
                Place the poster file at <code>public{imagePath}</code>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
