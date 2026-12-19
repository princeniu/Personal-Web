import { useEffect, useRef, useState } from 'react';
import styles from './work-image.module.css';

// Crops use the original pixel coordinates. The link to the original stays intact.
export function WorkImage({ image, alt, crop, reveal, eager = false }) {
  const { width, height, src, srcSet } = image;
  const ref = useRef();
  const [failed, setFailed] = useState();
  useEffect(() => {
    // A missing image can finish its request before React binds onError.
    if (ref.current?.complete && !ref.current.naturalWidth) setFailed(src);
  }, [src]);
  const frame = crop ?? { x: 0, y: 0, width, height };
  return (
    <div
      className={styles.frame}
      data-reveal={reveal}
      style={{ aspectRatio: frame.width / frame.height }}
    >
      {failed === src ? (
        <span className={styles.fallback}>{alt}</span>
      ) : (
        <img
          ref={ref}
          src={src}
          onError={() => setFailed(src)}
          srcSet={srcSet}
          sizes="(max-width: 696px) 100vw, (max-width: 1300px) 44vw, 560px"
          width={width}
          height={height}
          loading={eager ? 'eager' : 'lazy'}
          // React 18 passes this HTML attribute through in lowercase.
          {...(eager && { fetchpriority: 'high' })}
          alt={alt}
          style={
            crop
              ? {
                  width: `${(width / crop.width) * 100}%`,
                  left: `${(-crop.x / crop.width) * 100}%`,
                  top: `${(-crop.y / crop.height) * 100}%`,
                }
              : undefined
          }
        />
      )}
    </div>
  );
}
