import { lazy, Suspense, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Button } from '~/components/button';
import { DecoderText } from '~/components/decoder-text';
import { Heading } from '~/components/heading';
import { Section } from '~/components/section';
import { useTheme } from '~/components/theme-provider';
import { tokens } from '~/components/theme-provider/theme';
import { Transition } from '~/components/transition';
import { VisuallyHidden } from '~/components/visually-hidden';
import { useInterval, useScrollToHash } from '~/hooks';
import { useHydrated } from '~/hooks/useHydrated';
import { localizePath } from '~/i18n/route';
import { cssProps } from '~/utils/style';
import config from '~/config.json';
import { shouldSkipForDevice } from './graphics';
import styles from './intro.module.css';

const DisplacementSphere = lazy(() =>
  import('./displacement-sphere')
    .then(module => ({ default: module.DisplacementSphere }))
    .catch(() => ({ default: () => null }))
);

const zhDisciplines = ['人因工程', 'AI 产品', '原型设计', 'UX 研究', '设计工程'];
const wordTimeout = { enter: 3000, exit: 2000 };

export function Intro({ locale }) {
  const zh = locale === 'zh';
  const name = zh ? '牛拙Prince' : config.name;
  const disciplines = zh ? zhDisciplines : config.disciplines;
  const { theme } = useTheme();
  const hydrated = useHydrated();
  const reduceMotion = useReducedMotion();
  const animate = hydrated && !reduceMotion;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const scrollToHash = useScrollToHash();

  useInterval(
    () => setIndex(current => (current + 1) % disciplines.length),
    animate && !paused ? 5000 : null,
    theme
  );

  // Start the CSS reveal with the server markup, without flashing the final title.
  function wordStatus(status) {
    if (hydrated && reduceMotion) return 'entered';
    return status === 'exited' ? 'entering' : status;
  }

  function explore(event) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    event.preventDefault();
    scrollToHash(event.currentTarget.href);
  }

  return (
    <Section
      as="section"
      id="intro"
      aria-labelledby="intro-title"
      tabIndex={-1}
      className={styles.intro}
    >
      {animate && !shouldSkipForDevice() && (
        <Suspense fallback={null}>
          <DisplacementSphere />
        </Suspense>
      )}
      <Transition in key={theme} timeout={3000}>
        {({ visible, status }) => (
          <header className={styles.text}>
            <h1
              id="intro-title"
              className={styles.name}
              data-hydrated={hydrated}
              data-visible={!animate || visible}
            >
              {animate ? <DecoderText text={name} delay={500} /> : name}
            </h1>
            <Heading level={0} as="h2" className={styles.title}>
              <VisuallyHidden>
                {config.role} + {disciplines.join(zh ? '、' : ', ')}
              </VisuallyHidden>
              <span aria-hidden className={styles.row}>
                <span
                  className={styles.word}
                  data-status={wordStatus(status)}
                  style={cssProps({ delay: tokens.base.durationXS })}
                >
                  {config.role}
                </span>
                <span className={styles.line} data-status={wordStatus(status)} />
              </span>
              <span className={styles.row}>
                {disciplines.map((item, i) => (
                  <Transition unmount in={i === index} timeout={wordTimeout} key={item}>
                    {({ status, nodeRef }) => (
                      <span
                        aria-hidden
                        ref={nodeRef}
                        className={styles.word}
                        data-plus
                        data-long={item.length > 14}
                        data-status={wordStatus(status)}
                        style={cssProps({ delay: tokens.base.durationL })}
                      >
                        {item}
                      </span>
                    )}
                  </Transition>
                ))}
                {animate && (
                  <button
                    type="button"
                    className={styles.disciplineToggle}
                    onClick={() => setPaused(value => !value)}
                    aria-pressed={paused}
                    aria-label={zh ? '暂停领域轮播' : 'Pause rotating disciplines'}
                    title={zh ? (paused ? '继续' : '暂停') : paused ? 'Resume' : 'Pause'}
                  >
                    <svg
                      aria-hidden
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d={paused ? 'M8 5v14l11-7z' : 'M6 5h4v14H6zM14 5h4v14h-4z'} />
                    </svg>
                  </button>
                )}
              </span>
            </Heading>
            <p className={styles.positioning}>
              {zh
                ? '我做产品设计，也写代码，关注人怎样理解和控制 AI。我在塔夫茨大学读完了人因工程硕士。'
                : 'I’m a product designer with an MS in human factors from Tufts. I build tools that let people check and control what AI does.'}
            </p>
            <div className={styles.actions}>
              <Button
                href={localizePath('/#projects', locale)}
                onClick={explore}
                iconEnd="arrow-right"
              >
                {zh ? '查看精选作品' : 'Explore selected work'}
              </Button>
              <Button secondary href="/resume.pdf" download icon="resume">
                {zh ? '下载简历' : 'Download resume'}
              </Button>
            </div>
          </header>
        )}
      </Transition>
    </Section>
  );
}
