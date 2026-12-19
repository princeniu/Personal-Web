import { useLocation } from '@remix-run/react';
import { useEffect, useRef, useState } from 'react';
import { useHydrated } from '~/hooks/useHydrated';
import { getLocaleFromPathname } from '~/i18n/route';
import { getUiStrings } from '~/i18n/ui';
import styles from './carousel.module.css';

// CSS snap keeps all slides available before hydration. Controls and announcements
// follow the actual scroll position, including touch, trackpad and keyboard input.
export function Carousel({ width, height, images, renderAction, style, label }) {
  const { pathname } = useLocation();
  const locale = getLocaleFromPathname(pathname);
  const ui = getUiStrings(locale);
  const hydrated = useHydrated();
  const [index, setIndex] = useState(0);
  const strip = useRef();
  const drag = useRef();
  const canvas = useRef();
  const effect = useRef();

  useEffect(() => {
    if (!hydrated || !window.IntersectionObserver || navigator.connection?.saveData)
      return;
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    const node = strip.current;
    let near = false;
    let active = true;
    function update() {
      if (!near || !motion.matches) {
        effect.current?.dispose();
        effect.current = undefined;
        return;
      }
      import('./liquid')
        .then(({ createLiquid }) => {
          if (active && near && motion.matches && !effect.current) {
            effect.current = createLiquid(canvas.current, node);
            // A wrap or an End key can target a slide outside the browser's
            // lazy loading range. Only prepare this gallery as it approaches.
            if (effect.current) {
              for (const image of node.children) image.loading = 'eager';
            }
          }
        })
        .catch(() => {}); // Native scroll and controls are always available.
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        update();
      },
      { rootMargin: '280px' }
    );
    observer.observe(node);
    motion.addEventListener('change', update);
    return () => {
      active = false;
      observer.disconnect();
      motion.removeEventListener('change', update);
      effect.current?.dispose();
      effect.current = undefined;
    };
  }, [hydrated]);
  const total = images.length;
  const count =
    locale === 'zh'
      ? `第 ${index + 1} 张，共 ${total} 张。`
      : `Slide ${index + 1} of ${total}.`;

  function go(next) {
    const target = (next + total) % total;
    const node = strip.current;
    const width = node.getBoundingClientRect().width;
    const atRest = Math.abs(node.scrollLeft - index * width) < 1;
    const liquid = atRest && effect.current?.jump(index, target, Math.sign(next - index));
    // No intermediate slide should be announced during a direct jump.
    const direct = liquid || Math.abs(target - index) > 1;
    if (direct) setIndex(target);
    node.scrollTo({ left: target * width, behavior: direct ? 'instant' : 'auto' });
  }

  function onScroll({ currentTarget }) {
    const { scrollLeft } = currentTarget;
    const clientWidth = currentTarget.getBoundingClientRect().width;
    if (clientWidth) effect.current?.scroll(scrollLeft / clientWidth);
    if (clientWidth && !drag.current) {
      setIndex(Math.max(0, Math.min(total - 1, Math.round(scrollLeft / clientWidth))));
    }
  }

  function onKeyDown(event) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    const keys = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: total - 1 };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    go(keys[event.key]);
  }

  // Leave touch and trackpads to the browser. A mouse can still drag the image.
  function startDrag(event) {
    effect.current?.stop();
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const node = event.currentTarget;
    node.setPointerCapture(event.pointerId);
    node.dataset.dragging = 'true';
    drag.current = { x: event.clientX, scroll: node.scrollLeft };
  }

  function endDrag(event) {
    if (!drag.current) return;
    const node = event.currentTarget;
    const delta = event.clientX - drag.current.x;
    drag.current = null;
    delete node.dataset.dragging;
    if (event.type === 'pointerup' && Math.abs(delta) > node.clientWidth * 0.2) {
      go(index - Math.sign(delta));
    } else {
      go(index);
    }
  }

  return (
    <div
      className={styles.carousel}
      style={style}
      role="group"
      aria-label={label}
      aria-roledescription={locale === 'zh' ? '轮播图' : 'carousel'}
    >
      <div className={styles.stage}>
        <div
          className={styles.strip}
          style={{ aspectRatio: `${width} / ${height}` }}
          ref={strip}
          role={hydrated ? 'img' : 'group'}
          aria-label={hydrated ? `${count} ${images[index].alt}` : label}
          aria-live="polite"
          aria-atomic
          data-enhanced={hydrated}
          onScroll={onScroll}
          onPointerDown={startDrag}
          onPointerMove={event => {
            if (drag.current) {
              event.currentTarget.scrollLeft =
                drag.current.scroll + drag.current.x - event.clientX;
            }
          }}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onLostPointerCapture={endDrag}
        >
          {images.map((image, i) => (
            <img
              key={image.src ?? i}
              src={image.src}
              srcSet={image.srcSet}
              sizes={image.sizes}
              width={image.width}
              height={image.height}
              alt={image.alt}
              loading="lazy"
              decoding="async"
              draggable="false"
            />
          ))}
        </div>
        {hydrated && <canvas className={styles.liquid} ref={canvas} aria-hidden />}
      </div>
      {hydrated && (
        <div className={styles.nav}>
          <button
            type="button"
            onKeyDown={onKeyDown}
            data-prev
            aria-label={ui.previousSlide}
            onClick={() => go(index - 1)}
          >
            <ArrowLeft />
          </button>
          {images.map((image, i) => (
            <button
              key={image.src ?? i}
              type="button"
              onKeyDown={onKeyDown}
              className={styles.dot}
              aria-label={ui.jumpToSlide(i + 1)}
              aria-pressed={index === i}
              onClick={() => go(i)}
            />
          ))}
          <button
            type="button"
            onKeyDown={onKeyDown}
            data-next
            aria-label={ui.nextSlide}
            onClick={() => go(index + 1)}
          >
            <ArrowRight />
          </button>
        </div>
      )}

      {!hydrated && (
        <div className={styles.nav}>
          {images.map((image, i) => (
            <a href={image.src} key={image.src ?? i} aria-label={image.alt}>
              {i + 1}
            </a>
          ))}
        </div>
      )}
      {renderAction && (
        <div className={styles.action}>{hydrated && renderAction(index)}</div>
      )}
    </div>
  );
}

function ArrowLeft() {
  return (
    <svg aria-hidden fill="currentColor" width="18" height="42" viewBox="0 0 18 42">
      <path d="M18.03 1.375L16.47.125-.031 20.75l16.5 20.625 1.562-1.25L2.53 20.75z" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg aria-hidden fill="currentColor" width="18" height="42" viewBox="0 0 18 42">
      <path d="M-.03 1.375L1.53.125l16.5 20.625-16.5 20.625-1.562-1.25 15.5-19.375z" />
    </svg>
  );
}
