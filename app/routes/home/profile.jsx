import profileImgLarge from '~/assets/profile-large.jpg';
import profileImgPlaceholder from '~/assets/profile-placeholder.jpg';
import profileImg from '~/assets/profile.jpg';
import { profileContent as enProfile } from '~/data/site-content';
import { profileContent as zhProfile } from '~/data/content/zh/site-content';
import { DecoderText } from '~/components/decoder-text';
import { Divider } from '~/components/divider';
import { Button } from '~/components/button';
import { Heading } from '~/components/heading';
import { Image } from '~/components/image';
import { Section } from '~/components/section';
import { Text } from '~/components/text';
import { useLocation } from '@remix-run/react';
import { getLocaleFromPathname, localizePath } from '~/i18n/route';
import { media } from '~/utils/style';
import { useReveal } from './use-reveal';
import katakana from './katakana.svg';
import styles from './profile.module.css';

export function Profile({ id }) {
  const { ref, visible, animate } = useReveal();
  const portrait = useReveal();
  const { pathname } = useLocation();
  const locale = getLocaleFromPathname(pathname);
  const content = locale === 'zh' ? zhProfile : enProfile;

  return (
    <Section
      className={styles.profile}
      ref={ref}
      data-visible={visible}
      as="section"
      id={id}
      aria-labelledby="details-title"
      tabIndex={-1}
    >
      <div className={styles.content}>
        <div>
          <Heading className={styles.title} level={3} as="h2" id="details-title">
            {animate ? (
              <DecoderText text={content.heading} start={visible} delay={500} />
            ) : (
              content.heading
            )}
          </Heading>
          {content.description.split(/\n\n+/).map(paragraph => (
            <Text key={paragraph} className={styles.description} size="l" as="p">
              {paragraph}
            </Text>
          ))}
          <div className={styles.links}>
            <Button secondary href={localizePath('/contact', locale)} icon="send">
              {content.ctaLabel}
            </Button>
            <Button secondary href="/resume.pdf" download icon="resume">
              {content.resumeLabel}
            </Button>
          </div>
        </div>
        <div
          className={styles.portrait}
          ref={portrait.ref}
          data-visible={portrait.visible}
        >
          <div className={styles.tag} aria-hidden>
            <Divider
              notchWidth="64px"
              notchHeight="8px"
              collapsed={!portrait.visible}
              collapseDelay={800}
            />
            <span>{locale === 'zh' ? '关于我' : 'About me'}</span>
          </div>
          <div className={styles.image}>
            <Image
              reveal={portrait.animate && portrait.visible}
              delay={100}
              placeholder={profileImgPlaceholder}
              srcSet={`${profileImg} 1268w, ${profileImgLarge} 1920w`}
              width={1268}
              height={1900}
              sizes={`(max-width: ${media.mobile}px) 90vw, 420px`}
              alt={locale === 'zh' ? '牛拙 Prince 肖像' : 'Portrait of Zhuo (Prince) Niu'}
            />
            <svg className={styles.svg} aria-hidden viewBox="0 0 136 766">
              <use href={`${katakana}#katakana-profile`} />
            </svg>
          </div>
        </div>
      </div>
    </Section>
  );
}
