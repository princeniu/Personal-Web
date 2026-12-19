import { useEffect, useRef, useState } from 'react';
import { useLocation } from '@remix-run/react';
import { getLocaleFromPathname } from '~/i18n/route';
import styles from './inspector.module.css';

// The anchor is useful before hydration and on devices without native dialogs.
export function Inspector({ image, alt, children, focus }) {
  const { pathname } = useLocation();
  const zh = getLocaleFromPathname(pathname) === 'zh';
  const dialog = useRef();
  const stage = useRef();
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [failed, setFailed] = useState(false);
  const original = image.srcSet?.split(',').at(-1).trim().split(' ')[0] || image.src;
  const label = zh ? '查看原图' : 'View full image';

  // Focus the relevant part of a dense diagram instead of its top-left corner.
  useEffect(() => {
    const node = stage.current;
    if (!open || !zoom || !node) return;
    node.scrollLeft = node.scrollWidth * (focus?.x ?? 0.5) - node.clientWidth / 2;
    node.scrollTop = node.scrollHeight * (focus?.y ?? 0.5) - node.clientHeight / 2;
  }, [open, zoom, focus]);

  function inspect(event) {
    if (
      !dialog.current?.showModal ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    setOpen(true);
    setZoom(false);
    setFailed(false);
    dialog.current.showModal();
  }

  return (
    <>
      <a
        href={original}
        className={styles.trigger}
        onClick={inspect}
        aria-label={`${label} · ${alt}`}
      >
        {children || label}
      </a>
      <dialog
        ref={dialog}
        className={styles.viewer}
        aria-label={alt}
        onClose={() => setOpen(false)}
      >
        <div className={styles.controls}>
          <button type="button" aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
            {zoom ? (zh ? '适合窗口' : 'Fit to window') : zh ? '放大' : 'Zoom in'}
          </button>
          <button type="button" onClick={() => dialog.current.close()}>
            {zh ? '关闭' : 'Close'} ×
          </button>
        </div>
        {open && (
          <div
            ref={stage}
            className={styles.stage}
            data-zoom={zoom}
            role="region"
            aria-label={alt}
            // The zoomed image is a native two-axis scroller. Keyboard users can pan it.
            // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
            tabIndex={zoom ? 0 : undefined}
          >
            {failed ? (
              <p role="alert">
                {zh ? '图片加载失败。' : 'Image unavailable. '}
                {alt}
              </p>
            ) : (
              <img
                src={original}
                width={image.width}
                height={image.height}
                data-portrait={image.height > image.width}
                style={{ '--sourceWidth': `${image.width}px` }}
                alt={alt}
                onError={() => setFailed(true)}
              />
            )}
          </div>
        )}
      </dialog>
    </>
  );
}
