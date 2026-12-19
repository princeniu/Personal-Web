import { lazy, Suspense } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Button } from '~/components/button';
import { Section } from '~/components/section';
import { useHydrated } from '~/hooks/useHydrated';
import { localizePath } from '~/i18n/route';
import config from '~/config.json';
import { shouldSkipForDevice } from './graphics';
import styles from './intro.module.css';

const DisplacementSphere = lazy(() =>
  import('./displacement-sphere')
    .then(module => ({ default: module.DisplacementSphere }))
    .catch(() => ({ default: () => null }))
);

export function Intro({ locale }) {
  const zh = locale === 'zh';
  const isHydrated = useHydrated();
  const reduceMotion = useReducedMotion();
  return (
    <Section as="header" id="intro" tabIndex={-1} className={styles.intro}>
      {isHydrated && !reduceMotion && !shouldSkipForDevice() && (
        <Suspense fallback={null}>
          <DisplacementSphere />
        </Suspense>
      )}
      <div className={styles.text}>
        <h1 id="intro-title" className={styles.name}>
          {zh ? '牛拙 Prince' : config.name}
        </h1>
        <p className={styles.title}>{config.role}</p>
        <div className={styles.about}>
          <p className={styles.positioning}>
            {zh
              ? '我做产品设计，也写代码，关注人怎样理解和控制 AI。我在塔夫茨大学读完了人因工程硕士。'
              : 'I’m a product designer with an MS in human factors from Tufts. I build tools that let people check and control what AI does.'}
          </p>
          <nav
            className={styles.actions}
            aria-label={zh ? '简历与联系' : 'Resume and contact'}
          >
            <Button secondary href="/resume.pdf" download icon="resume">
              {zh ? '下载简历' : 'Download resume'}
            </Button>
            <Button
              secondary
              href={localizePath('/contact', locale)}
              iconEnd="arrow-right"
            >
              {zh ? '联系我' : 'Contact'}
            </Button>
          </nav>
        </div>
      </div>
    </Section>
  );
}
