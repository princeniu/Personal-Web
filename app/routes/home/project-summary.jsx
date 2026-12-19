import { lazy, Suspense, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Button } from '~/components/button';
import { Section } from '~/components/section';
import { deviceModels } from '~/components/model/device-models';
import { useInViewport, useWindowSize } from '~/hooks';
import { localizePath } from '~/i18n/route';
import { media } from '~/utils/style';
import { WorkImage } from '../projects/work-image';
import { shouldSkipForDevice } from './graphics';
import styles from './project-summary.module.css';

const Laptop = lazy(() =>
  import('~/components/model')
    .then(module => ({ default: module.Model }))
    .catch(() => ({ default: () => null }))
);

function LaptopPreview({ laptop }) {
  const ref = useRef();
  const visible = useInViewport(ref, true);
  const { width } = useWindowSize();
  const reduceMotion = useReducedMotion();
  const show = visible && width > media.tablet && !reduceMotion && !shouldSkipForDevice();

  return (
    <div ref={ref} className={styles.device} aria-hidden>
      {show && (
        <Suspense fallback={null}>
          <Laptop
            className={styles.model}
            alt={laptop.alt}
            models={[
              { ...deviceModels.laptop, texture: { ...laptop.texture, sizes: '45vw' } },
            ]}
          />
        </Suspense>
      )}
    </div>
  );
}

export function ProjectSummary({ project, index, locale }) {
  const { title, description, context, path, image, alt, crop, laptop, ctaLabel } =
    project;
  const href = localizePath(path, locale);
  const id = `project-${index}`;

  return (
    <Section as="section" id={id} aria-labelledby={`${id}-title`}>
      <div className={styles.content} data-reverse={index % 2 === 0}>
        <div className={styles.details}>
          <p className={styles.context}>
            <span aria-hidden>{String(index).padStart(2, '0')}</span>
            {context}
          </p>
          <h2 id={`${id}-title`}>{title}</h2>
          <p className={styles.description}>{description}</p>
          <Button href={href} iconEnd="arrow-right" iconHoverShift secondary={index > 1}>
            {ctaLabel}
          </Button>
        </div>
        <a href={href} className={styles.visual} aria-label={ctaLabel} tabIndex={-1}>
          <WorkImage image={image} crop={crop} alt={alt} eager={index === 1} />
          {laptop && <LaptopPreview laptop={laptop} />}
        </a>
      </div>
    </Section>
  );
}
