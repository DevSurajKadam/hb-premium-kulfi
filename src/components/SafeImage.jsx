import { useState } from 'react';
import { assetUrl } from '../utils/assets.js';
import './SafeImage.css';

/**
 * <img> that resolves the GitHub Pages base path and shows an elegant branded
 * placeholder if the file is missing or fails to load.
 */
export default function SafeImage({ src, alt, className = '', lazy = true, width, height, ...rest }) {
  const [failed, setFailed] = useState(false);
  const url = assetUrl(src);

  if (!url || failed) {
    return (
      <div className={`safe-image__fallback ${className}`} role="img" aria-label={alt || 'Image coming soon'}>
        <span className="safe-image__mono" aria-hidden="true">HB</span>
        <span className="safe-image__note" aria-hidden="true">Image coming soon</span>
      </div>
    );
  }

  return (
    <img
      src={url}
      alt={alt}
      className={className}
      loading={lazy ? 'lazy' : 'eager'}
      decoding="async"
      width={width}
      height={height}
      onError={() => setFailed(true)}
      {...rest}
    />
  );
}
