import { lazy, Suspense } from 'react';
import { Button } from '~/components/button';
import { Loader } from '~/components/loader';
import { Divider } from '~/components/divider';
import { Section } from '~/components/section';
import { deviceModels } from '~/components/model/device-models';
import { localizePath } from '~/i18n/route';
import { WorkImage } from '../projects/work-image';
import { shouldSkipForDevice } from './graphics';
import { useReveal } from './use-reveal';
import katakana from './katakana.svg';
import styles from './project-summary.module.css';

const Model = lazy(() =>
  import('~/components/model')
    .then(module => ({ default: module.Model }))
    .catch(() => ({ default: () => null }))
);

const phonePositions = [
  { x: 0.3, y: 1.1, z: 0 },
  { x: 1.4, y: -0.5, z: 0.3 },
];

function DevicePreview({ device, title }) {
  const { type, textures } = device;
  const phone = type === 'phone';
  const template = deviceModels[type];
  return (
    <div className={styles.device} aria-hidden>
      <svg className={styles.svg} viewBox="0 0 751 136">
        <use href={`${katakana}#katakana-project`} />
      </svg>
      <Loader center className={styles.loader} />
      <Suspense fallback={null}>
        <Model
          className={styles.model}
          alt={title}
          cameraPosition={{ x: 0, y: 0, z: phone ? 11.5 : 8 }}
          showDelay={phone ? 300 : 700}
          models={textures.map((texture, index) => ({
            ...template,
            position: phone ? phonePositions[index] : template.position,
            texture: {
              ...texture,
              sizes: phone ? '30vw' : '(max-width: 1040px) 90vw, 48vw',
            },
          }))}
        />
      </Suspense>
    </div>
  );
}

export function ProjectSummary({ project, index, locale }) {
  const { title, description, context, path, image, alt, crop, device, ctaLabel } =
    project;
  const { ref, animate, visible } = useReveal();
  const enhance =
    device &&
    animate &&
    !shouldSkipForDevice() &&
    window.CSS?.supports('selector(:has(*))');
  const href = localizePath(path, locale);
  const id = `project-${index}`;

  return (
    <Section
      as="section"
      ref={ref}
      id={id}
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
      className={styles.summary}
      data-visible={visible}
      data-reverse={index % 2 === 0}
    >
      <div className={styles.content}>
        <div className={styles.details}>
          <div className={styles.index} aria-hidden>
            <Divider
              notchWidth="64px"
              notchHeight="8px"
              collapsed={!visible}
              collapseDelay={800}
            />
            <span>{String(index).padStart(2, '0')}</span>
          </div>
          <h2 id={`${id}-title`}>{title}</h2>
          <p className={styles.description}>{description}</p>
          <p className={styles.context}>{context}</p>
          <div className={styles.action}>
            <Button href={href} iconEnd="arrow-right" iconHoverShift>
              {ctaLabel}
            </Button>
          </div>
        </div>
        <a
          href={href}
          className={styles.visual}
          aria-label={ctaLabel}
          tabIndex={-1}
          data-device={device?.type}
          data-enhance={enhance}
        >
          <div className={styles.still}>
            <WorkImage image={image} crop={crop} alt={alt} />
          </div>
          {enhance && visible && <DevicePreview device={device} title={title} />}
        </a>
      </div>
    </Section>
  );
}
